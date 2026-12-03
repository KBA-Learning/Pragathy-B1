
import { Router } from "express";
import bcrypt from "bcrypt";

const router = Router();

// Temporary user storage using Map
const user = new Map();

// GET route
router.get('/', (req, res) => {
    res.send("This is routing");
});

// POST signup route
router.post('/signup', async (req, res) => {

    // Outer try-catch
    try {

        // Extract user details
        const { username, Email, Password } = req.body;

        // Check whether all fields are provided
        // if (!username || !Email || !Password) {
        //     return res.status(400).json({
        //         msg: "Please enter all input details"
        //     });
        // }

        console.log("Username:", username);

        // Inner try-catch
        try {

            // Hash the password
            const newPassword = await bcrypt.hash(Password, 10);

            console.log("Hashed Password:", newPassword);

            // Check whether username already exists
            const result = user.get(username);

            if (result) {
                return res.status(400).json({
                    msg: "Username already exists"
                });
            }
            else {

                // Store user details
                user.set(username, {
                    username,
                    Email,
                    newPassword
                });

                return res.status(201).json({
                    msg: "Successfully created"
                });
            }

        }
        catch (error) {

            // Inner catch handles errors in signup processing
            return res.status(500).json({
                msg: "Something went wrong during password hashing or signup processing"
            });
        }

    }
    catch (err) {

        // Outer catch handles errors in the outer try block
        return res.status(500).json({
            msg: "Something went wrong"
        });
    }

});


router.post('/login',async(req,res)=>{
    console.log(req.body);
    
    const {UserName,Password} = req.body
    const result = user.get(UserName)
    if(!result){
       return res.status(404).json({msg:'UserName not registered'})
    }
    const valid =await bcrypt.compare(Password,result.newPassword)
    if(!valid){
        return res.status(401).send("enter correct password")
    }
    console.log(valid);
    res.status(200).send("logged in successfully")
})

export { router };
