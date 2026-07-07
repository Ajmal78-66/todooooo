const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const port = process.env.PORT || 8998;

const loginRoute = require("./servers/signin");
const signupRoute = require("./servers/signup");
const todoRoutes = require("./servers/todo");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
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
