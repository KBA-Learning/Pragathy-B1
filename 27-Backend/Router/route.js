import { Router } from "express";

const router = Router();


// GET route
router.get('/', (req, res) => {
    res.send("This is routing");
});

router.post('/signup', async (req, res) => {
    try {
        const { username, Email, Password } = req.body;
        console.log("Username:", username);

        // if (!username || !Email || !Password) {
        //     return res.status(400).json({
        //         msg: "Please enter all input details"
        //     });
        // }
// return res.status(201).send("signed up successfully")
return res.status(201).json({msg:"signed up successfully"})

    } catch (error) {
        console.log(error);
        
        // return res.send(error)
         return res.status(500).json({
           msg: "Something went wrong",
            
        });
    }
});
export { router };