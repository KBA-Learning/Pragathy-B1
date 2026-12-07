import express, { json } from "express"
import {router} from './Router/route.js'
import { authenticate } from "./Middleware/auth.js"

const app=express()
const port=8000
app.use(json())
app.get('/',(req,res)=>{
    res.send('welcome')
    console.log("This is welcome page");
    
})

app.use('/',router,authenticate)

app.get('/welcome',(req,res)=>{
    res.send("Here starts routing")
})
app.listen(port,()=>{
    console.log("app is listening to port no ",port);
    
})
