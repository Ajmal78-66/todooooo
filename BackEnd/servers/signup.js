const express = require("express");
const bcrypt = require("bcryptjs");
const router = express.Router();
const LoginModel = require("../MongoDb/model");

router.post("/", async (req, res) => {
  const { UserName, Password } = req.body;

  if (!UserName?.trim() || !Password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  if (Password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  try {
    const exist = await LoginModel.findOne({ UserName: UserName.trim() });

    if (exist) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(Password, 12);
    const user = await LoginModel.create({
      UserName: UserName.trim(),
      Password: hashedPassword,
    });

    res.status(201).json({
      message: "Signup successful",
      user: { _id: user._id, UserName: user.UserName },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
