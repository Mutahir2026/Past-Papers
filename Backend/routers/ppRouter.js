const db=require('../model/def')
const path=require('path')
const express=require('express');
const { error } = require('console');
const app=express()
const router=express.Router();
router.use(express.urlencoded());
router.get("/",(req,res,next)=>{
  res.sendFile(path.join(__dirname,"../","../","Frontend","user.html"))

})
router.post("/users",async(req,res,next)=>{
  console.log(req.body)
  const {course,year,type}=req.body;
  if (!course || !year ||!type) {
    return res.send("Kindly! Select all the fields")
  }
try
{
  const rows=await db.SearchPapers(course,year,type);
  return rows;
}
catch(err)
{
  console.log(error);
} 
})

module.exports=router
