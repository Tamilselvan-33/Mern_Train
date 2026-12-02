const bcrypt = require("bcryptjs");
const User = require("../models/user.model");
const jwt = require("jsonwebtoken");

const register_user = async (req,res) => {
    try{
        const {name , email , password} = req.body;
        const existing_user = await User.findOne({email});
        if(existing_user){
            return res.status(400).json({
                message : "User already exists with this email"
            });
        }

        const hashed_password = await bcrypt.hash(password , 10);
        const new_user = new User({
            name,
            email,
            password : hashed_password
        });
        await new_user.save();
        res.status(201).json({
            message : "User registered successfully",
            user : {
                id : new_user._id,
                name : new_user.name,
                email : new_user.email
            }
        });
    }
    catch(err){
        console.error("Error in registering user : " , err.message);
        res.status(500).json({
            message : "Internal server error"
        });
    }
}

module.exports = {
    register_user
};