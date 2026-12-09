import express, { json } from "express"
import router from "./router/route.js"
import dotenv from "dotenv"
import { admin } from "./router/adminroute.js"
import { authenticate } from "./Middleware/auth.js"
import admincheck from "./Middleware/admin.js"
import user from "./router/courseroute.js"
dotenv.config()
const app=express()
// const port=8001
app.use(json())
app.use('/',router)
app.use('/user',authenticate,user)
app.use('/admin',authenticate,admincheck,admin)

app.listen (process.env.PORT,()=>{
console.log("app is listening to port no",process.env.PORT);

})