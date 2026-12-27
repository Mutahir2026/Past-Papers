
const path=require('path')
const express=require('express')
const app=express()
const router=express.Router();
router.use(express.urlencoded());
router.get("/",(req,res,next)=>{
  res.sendFile(path.join(__dirname,"../","../","Frontend","user.html"))

})
router.post("/users",(req,res,next)=>{
  console.log(req.body)
  res.sendFile(path.join(__dirname,"../","../","Frontend","user.html"))
  // first body will go to database to fetch searched paper then
  //we will display the searched paper in the user.html using ejs
  //we use the select so the displayed name will be exactly the same as it in db
})

module.exports=router
