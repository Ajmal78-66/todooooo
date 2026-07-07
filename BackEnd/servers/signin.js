const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const router = express.Router();
const LoginModel = require("../MongoDb/model");

router.post("/", async (req, res) => {
  const { UserName, Password } = req.body;

  if (!UserName?.trim() || !Password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  try {
    const user = await LoginModel.findOne({ UserName: UserName.trim() });

    if (!user) {
      return res.status(401).json({ message: "Invalid user name or password" });
    }

    const isMatch = await bcrypt.compare(Password, user.Password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid user name or password" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      message: "Login successful",
      user: { _id: user._id, UserName: user.UserName },
      token,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
