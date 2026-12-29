async function GetResponse() {
let rows=await fetch("/users");
if (rows==="Kindly! Select all the fields") 
{
  let course =documen(".course")
  course.nodeValue=rows
}
}