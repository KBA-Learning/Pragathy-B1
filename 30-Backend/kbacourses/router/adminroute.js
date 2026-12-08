import { Router } from "express";

const admin=Router()

const course=new Map

admin.post('/addCourse',(req,res)=>{
    try{
const {CourseName,CourseId,CourseType,Description,Price}=req.body
if (course.get(CourseName)){
    return res.send("course already exist")
}
else{
    course.set(CourseName,{CourseId,CourseType,Description,Price})
    return res.send("course added successfully")
}
    }

    catch{
        res.send("something went wrong")
    }
})


export  { admin, course }