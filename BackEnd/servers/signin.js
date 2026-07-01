const express = require("express")
const router = express.Router()
const LoginModel = require("../MongoDb/model")
const jwt = require("jsonwebtoken")

router.post("/",async(req,res)=>{
 const { UserName, Password } = req.body;

try{
 const loger = await LoginModel.findOne({UserName,Password})

 if(!loger){
 return res.json({message: "invalid user name or password"})
 }

const token = jwt.sign({id: loger._id},"bvhvhgjvhjvgjhvhjvjhvhjvhvhgv")
console.log(token)
res.json({message:"Login successful",user: loger, token : token})}

catch(err){
   res.json({ error: err.message });
}

})

  module.exports = router