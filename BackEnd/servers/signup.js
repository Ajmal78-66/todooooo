const express = require("express")
const router = express.Router()
const LoginModel = require("../MongoDb/model")


router.post("/", async (req, res,) => {
  const { UserName, Password } = req.body;

  try {

    const exist = await LoginModel.findOne({ UserName });

    if (exist) {
      return res.json({ message: "User already exists" });
    }

    const usert = await LoginModel.create(req.body);

    res.json({ message: "Signup successful", user: usert });

  } catch (err) {
    res.json({ error: err.message });
  }
});


module.exports = router