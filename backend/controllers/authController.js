import TryCatch from "../utils/TryCatch.js";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';


// export const register = async(req,res) =>{
//     try{
//     const {username, password, role} = req.body;
//     const hashedPassword = await bcrypt.hash(password, 10);
//     const newUser = new User({username, password: hashedPassword, role});
//     await newUser.save();
//     res.status(201).json({
//         message:`User registered with username ${username}`
//     })
//     }catch(err){
//         res.status(500).json({
//             message:`Something went wrong`
//         })
//     }
// }

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role
    });

    await newUser.save();

    res.status(201).json({
      message: `User registered with email ${email}`,
      user: { id: newUser._id, name: newUser.name, role: newUser.role }
    });
  } catch (err) {
    console.error("Register Error:", err);  
    res.status(500).json({ message: "Something went wrong" });
  }
};


// export const login = async(req,res)=>{
//     try{
//         const {email,password} = req.body;
//         const user = await User.findOne(username,password);
//         if(!user){
//             return res.status(404).json({
//                 message:`User with username ${username} not found`
//             })
//         }
//         const isMatch = await bcrypt.compare(password, user.password);
//         res.status(200).json({
//             message:`Successfully logged in`
//         });
//         if(!isMatch){
//             return res.json({message: `Invalid credentials`});
//         }

//         const tokon = jwt.sign(
//             {id:user._id, role:user._role}, process.env.JWT_SEC,
//             {expiresIn:"1h"}
//         );
//         res.status(200).json({token});
//     }
//     catch(err){
//         res.status(500).json({
//                message:`SOmething went Wrong`
//         })
//     }
// }


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    //Check user existence
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: `User with email ${email} not found`
      });
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SEC,
      { expiresIn: "1h" }
    );

    //Send response
    res.status(200).json({
      message: "Successfully logged in",
      token,
      user: { id: user._id, name: user.name, role: user.role }
    });

  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};