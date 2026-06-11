import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import TryCatch from "../utils/TryCatch.js";
import User from "../models/User.js";

const createUser = TryCatch(async(req,res)=>{
    try{
    const {name,email,password, role} = req.body;
    const isUserExist= await User.findOne({email});
    if(isUserExist){
        throw new Error("User already exists with this email");

    }
    password = await bcrypt.hash(password, 8);
    const user = await User.create({name,email,password,role});

    console.log(`Created user successuly`);
    res.status(201).json({
        message: `User created successfully`
    })
    }
    catch(err){
        throw new Error(err.message);
    }
});


const findUserById = TryCatch(async(req,res)=>{
    try{
        const user = await User.findOne({email});

        if(!user){
            res.status(404).json({
                message:"User not found"
            })
        }
        res.status(200).json({
            message:`User found`
        });

    }
    catch(err){
        throw new Error(err.message);
    }
});


export const getAllUsers = TryCatch(async (req,res)=>{
    try{

        const users = await User.find();
        res.status(200).json({users});


    }
    catch(err){
        throw new Error(err.message);
    }
});

module.exports = {
    createUser,
    findUserById,
    getAllUsers
}