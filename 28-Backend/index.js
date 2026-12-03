import express, { json } from "express"
import {router} from './Router/route.js'

const app=express()
const port=8000
app.use(json())
app.get('/',(req,res)=>{
    res.send('welcome')
    console.log("This is welcome page");
    
})

app.use('/',router)

app.get('/welcome',(req,res)=>{
    res.send("Here starts routing")
})
app.listen(port,()=>{
    console.log("app is listening to port no ",port);
    
})
