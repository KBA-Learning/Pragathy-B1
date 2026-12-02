import express, { json } from "express"
import {router} from './Router/route.js'

const app=express()
const port=8000
app.use(json())
app.get('/welcome',(req,res)=>{
    res.send('welcome')
})

app.use('/',router)

app.get('/',(req,res)=>{
    res.send("Here starts routing")
})

app.post('/',(req,res)=>{
    res.send("Here starts post")
})


app.listen(port,()=>{
    console.log("app is listening to port no ",port);
    
})