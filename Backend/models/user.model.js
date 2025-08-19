import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    name: 
    {
        type: String,
        require: true,
    },

    email: 
    {
        type: String,
        require: true,
        unique: true,
        lowercase: true,
    },

    password: 
    {
        type: String,
        require: true,
    },

    confirmPassword: 
    {
        type: String,
        require: true,
    },
},
{
    timestamp: true, //created At and updatede At
});

const User = mongoose.model("User", userSchema);
export default User;