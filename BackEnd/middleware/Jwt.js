const jwt = require("jsonwebtoken")
const JwtVerify =(req, res, next)=>{ 
  const token = req.header("Authorization") 
  if(!token){ return res.json({message: "no token found"}) }
   try{ const decode = jwt.verify(token, "bvhvhgjvhjvgjhvhjvjhvhjvhvhgv")
     req.user = decode
      next() } catch(err){ return res.json({ message: "invalid token"}) } }
     module.exports = JwtVerify