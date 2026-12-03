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

const login_user = async (req,res) => {
    try{
        const {email , password} = req.body;

        if(!email || !password){
            return res.status(400).json({
                message : "Please provide email and password"
            });
        }

        const existing_user = await User.findOne({email});

        if(!existing_user){
            return res.status(400).json({
                message : "Invalid email or password"
            });
        }

        const is_password_valid = await bcrypt.compare(password , existing_user.password);

        if(!is_password_valid){
            return res.status(400).json({
                message : "Invalid email or password"
            });
        }

        const token = jwt.sign({id : existing_user._id} , process.env.JWT_SECRET , {expiresIn : "1h"});
        res.cookie("token", token, { httpOnly: true, secure: process.env.NODE_ENV === "production" });

        res.status(200).json({
            message : "User logged in successfully",
            token
        });
    }
    catch(err){
        console.error("Error in logging in user : " , err.message);
        res.status(500).json({
            message : "Internal server error"
        });
    }
}


module.exports = {
    register_user,
    login_user
};