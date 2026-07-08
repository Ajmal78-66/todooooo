const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

const port = process.env.PORT || 8998;

const loginRoute = require("./servers/signin");
const signupRoute = require("./servers/signup");
const todoRoutes = require("./servers/todo");

const app = express();

app.set("trust proxy", 1);

const configuredOrigins = [process.env.CLIENT_URL, process.env.FRONTEND_URL]
  .flatMap((value) => (value ? value.split(",").map((origin) => origin.trim()).filter(Boolean) : []));

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || configuredOrigins.length === 0 || configuredOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(null, false);
      }
    },
    credentials: true,
  })
);
app.use(express.json());

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  console.error("MONGODB_URI is not set in .env");
  process.exit(1);
}

mongoose
  .connect(mongoUri)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });

app.use("/login", loginRoute);
app.use("/signup", signupRoute);
app.use("/todos", todoRoutes);

app.listen(port, () => console.log(`Server running on port ${port}`));
