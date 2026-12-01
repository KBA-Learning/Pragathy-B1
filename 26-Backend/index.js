import express from "express";

const app=express();
const port=8000;

app.listen(port,()=>{
console.log("app is listening to port no",port);

})