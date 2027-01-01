import { Router } from "express";
// import { course } from "./adminroute.js";
import Course from "../models/courseModel.js";


const user = Router()

user.get('/getCourseByName', async (req, res) => {
    try {
        const key = req.query.CourseName;

        const result = await Course.findOne({ courseName: key });
        // console.log("result=" + result);
        if (result) {
            res.status(200).json({ result });
        }
        else {
            res.status(404).json({ msg: "Course not found" });
        }

    }
    catch (err) {
        console.log(err)
        res.status(500).json({
            msg: "Internal Server Error"
        });
    }
});

user.get('/getCourseImage', async (req, res) => {
    try {
        const key = req.query.CourseName;

        const result = await Course.findOne({ courseName: key });
        // console.log("result=" + result);
        if (result) {
            // res.status(200).json({ result });
            if (!result.image) {
                return res.status(404).json({
                    msg: "Image not found for this course"
                });
            }

            const imageBuffer = Buffer.from(result.image, "base64");
            const compressedImage = await sharp(imageBuffer).resize({ width: 300 }).jpeg({ quality: 70 }).toBuffer();
            res.set({
                "Content-Type": "image/jpeg",
            });

            res.send(compressedImage);
        }
        else {
            res.status(404).json({ msg: "Course not found" });
        }

    }
    catch (err) {
        console.log(err)
        res.status(500).json({
            msg: "Internal Server Error"
        });
    }
});

user.get('/getCourse/:name', async (req, res) => {
    try {
        const key = req.params.name;

        // const result = course.get(key);
        const result = await Course.findOne({ courseName: key });

        if (result) {
            res.status(200).json({ result });
        }
        else {
            res.status(404).json({ msg: "Course not found" });
        }

    }
    catch (err) {
        res.status(500).json({
            msg: "Internal Server Error"
        });
    }
});

user.get("/getAllCourse", async (req, res) => {
    try {
        // res.status(200).json(Object.fromEntries(course))
        const allCourses = await Course.find();
        res.status(200).json(allCourses);
    }
    catch {
        res.status(500).json("Internal Server Error")
    }
})

export default user