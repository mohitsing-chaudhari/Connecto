const express = require("express")
const authRouter = express.Router();
const validator = require('validator');
const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')

authRouter.post('/register',async(req,res)=>{
    try{
        const {firstName,lastName,email,password,bio,photourl} = req.body;
        if(!validator.isEmail(email)){
            throw new Error("Invalid Email");
        }
        if(!validator.isStrongPassword(password)){
            throw new Error("Enter strong password");
        }
        const passwordHash = await bcrypt.hash(password,10);

        const user = new User({
            firstName,
            lastName,
            email,
            password:passwordHash,
            bio,
            photourl
        });

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "User already exists!" });
        }

        await user.save();
        res.json({
            message:"user added successfully",
            data:user
        });
    }catch(err){
       res.status(404).json({message:err.message});
    }
});


authRouter.post('/login',async(req,res)=>{
    try{
        const {email,password} = req.body;
        if(!validator.isEmail(email)){
            throw new Error("Invalid Email");
        }   
        const user = await User.findOne({email:email});

        if(!user){
            return res.status(404).send("User not found");
        }

        const isPasswordCorrect = await bcrypt.compare(password,user.password);

        if(!isPasswordCorrect){
            return res.status(404).send("Incorrect Password");
        }
        const token = await jwt.sign({_id:user._id},"Connecto",{expiresIn:"7d"});
        res.cookie("token",token);
        return res.status(200).json({ message: "Login successful", user });
    }catch(err){
        res.status(404).json({message:err.message});
    }
});

authRouter.post("/logout",async(req,res)=>{
    res.cookie("token",null,{
        expires:new Date(Date.now())
    });
    res.json("Logout Successful!!!")
});

module.exports = authRouter;