const path=require('path')
const express=require('express')
const db=require('../model/def')
const app=express()
const router=express.Router()
router.get("/",(req,res,next)=>{
  res.sendFile(path.join(__dirname,"../","../","Frontend","user.html"))

})
router.post("/report",async (req,res,next)=>{
  console.log(req.body)
  let {title,email,text}=req.body;
  try
  {
   db.InsertReports(title,email,text);
  }
  catch(err)
  {
    res.status(500).send("DB issues")
  }
  res.status(200).send("ALL Good");
})

module.exports=router
