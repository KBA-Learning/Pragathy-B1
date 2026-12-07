
import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"



const router = Router();

// Temporary user storage using Map
const user = new Map();

// GET route
router.get('/', (req, res) => {
    res.send("This is routing");
});

// POST signup route
router.post('/signup',async(req,res)=>{
    
    // const details = req.body
    // console.log(details.FirstName);
    try{
    const {FirstName,LastName,UserName,Password,UserRole}= req.body
    console.log(FirstName);
    try{
    const newPassword =  await bcrypt.hash(Password,10)
    console.log(newPassword);
    const result = user.get(UserName)
    if(result){
        res.status(400).json({ msg: 'Username already exist' })
        // res.status(400).send("Username already exist")
    }
    else{
    user.set(UserName,{FirstName,LastName,newPassword,UserRole})
    // res.status(201).json({msg:'Successfullly created'});
    res.status(201).send('Successfully created');
    }}
    catch{
        res.status(404).json({msg:"Something went wrong "})
    }
    }
    catch{
        res.status(500).send(error)
    }
})

router.post('/login1',async(req,res)=>{
    const {UserName,Password} = req.body
    const result = user.get(UserName)
    if(!result){
        res.status(404).json({msg:'UserName not registered'})
    }
    const valid =await bcrypt.compare(Password,result.newPassword)
    console.log(valid);
    res.status(200).send("signed up successfully")
})
router.post('/login',async(req,res)=>{
 try{
    const {UserName,Password} = req.body
    const result = user.get(UserName)
    if(!result){
        res.status(404).json({msg:'UserName not registered'})
    }
    const valid =await bcrypt.compare(Password,result.newPassword)
    console.log(valid);

    if(valid){
       const token = jwt.sign({UserName,UserRole:result.UserRole},process.env.SECRET_KEY,{expiresIn:'1h'})
       console.log(token);
       if(token){
        res.cookie('authToken',token,{
            httpOnly:true
        })
        res.status(200).json({msg:'Succesfully loggedin'})
       }
       else{
        res.status(400).json({msg:'Something wrong in token generation'})
       }
    }
}catch{
    res.status(500).json({msg:'Something went wrong'})
}
 
})


export { router };
