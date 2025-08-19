import User from "../models/user.model.js";
import bcrypt from "bcryptjs"
import createTokenAndSaveCookie from "../jwt/generateToken.js"

const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        
        const user = await User.findOne({email})
        const isMatch = await bcrypt.compare(password, user.password);
        if(!user || isMatch){
            return res.status(404).json({message: "Invalid User  or Password"});
        }
        
        createTokenAndSaveCookie(user._id, res);
        res.status(201).json({
            message: "User Logged in Successfully",
            User: {
                _id: user._id,
                name: user.name,
                email: user.email,
            },
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Server Error"});
    }
}

export default login;