const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config()

const port = process.env.port

const loginRoute = require("./servers/signin");
const signupRoute = require("./servers/signup");
const todoRoutes = require("./servers/todo");




const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/login")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.use("/login", loginRoute);
app.use("/signup", signupRoute);
app.use("/todos", todoRoutes);


app.listen(port, () => console.log(`Server running on ${port}`));
