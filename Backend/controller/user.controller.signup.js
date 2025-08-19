import User from "../models/user.model.js";
import bcrypt from "bcryptjs"
import createTokenAndSaveCookie from "../jwt/generateToken.js"
const signup = async (req, res) => {
    try {

        const {name, email, password, confirmPassword} = req.body;
        if(password != confirmPassword){
            return res.status(400).json({message: "Password does not match"});
        };
        const user = await User.findOne({email})
        if(user){
            return res.status(400).json({message: "User already exists"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            name,
            email,
            password: hashedPassword,

        });
        await newUser.save();
        if(newUser) {
            createTokenAndSaveCookie(newUser._id, res);
            res.status(201).json({message: "User Registered Successfully", 
                user: {
                    _id: newUser._id,
                    name: newUser.name,
                    email: newUser.email
                }
            });
        }
        
    } catch (error) {
        console.log(error);
    }
};






export default signup;