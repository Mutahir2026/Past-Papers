const path=require('path')
const express=require('express')
const app=express()
const ppRouter=require('./routers/ppRouter.js')
const reportRouter=require('./routers/reportRouter.js')
app.use(express.static(path.join(__dirname,"../","Frontend")))
app.use(ppRouter);
app.use(reportRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});