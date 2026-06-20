const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

router.post("/register" , async (req , res) => {
    try{
        const {name , email , password} = req.body;

        const userExists = await user.findone({email});
        if (userExists){
            return res.status(400).json({message: "User already exists"});
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash (password , salt);

        const newUser = await user.create({
            name,
            email,
            password: hashedPassword;
        });

        res.status(201).json({
            message: "User registered sucessfully!",
            user: {
                id: newUser_.id,
                name: newUser.name,
                email: newUser.email,
            },
        });
    } catch (error){
        res.status(500).json({message: error.message})
    }
})