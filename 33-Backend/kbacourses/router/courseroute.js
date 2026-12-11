import { Router } from "express";
import { course } from "./adminroute.js";
const user=Router()


user.get('/getCourseByName', (req, res) => {
    try {
        const key = req.query.CourseName;

        const result = course.get(key);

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

user.get('/getCourse/:name', (req, res) => {
    try {
        const key = req.params.name;

        const result = course.get(key);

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
user.get("/getAllCourse", (req, res) => {
    try {
       
        
        res.status(200).json(Object.fromEntries(course))
    }
    catch {
        res.status(500).json("Internal Server Error")
}
})

export default user