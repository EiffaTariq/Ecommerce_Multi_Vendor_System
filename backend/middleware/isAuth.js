// import jwt from 'jsonwebtoken';
// //import { User } from '../models/User.js'
// import User from '../models/User.js';
// const isAuth = async(req,res, next)=>{
//     try{
//         const token = req.headers["authorization"]?.split(" ")[1] || req.cookies.token;
//         if(!token)
//         {
//             return res.status(403).json({
//                 message: "Unauthorized"
//             })
//         }
//         const decodedData = jwt.verify(token, process.env.JWT_SEC);

//         if(!decodedData){
//             return res.status(400).json({
//                 message: "Token expired"
//             })
//         }
//         req.user = await User.findById(decodedData.id);


//         next();
//     }
//     catch(error){
//         // res.status(500).json({
//         //     message: "Please login"
//         // })
//          console.error(error);  // log the actual error
//         res.status(401).json({
//         message: "Authentication failed",
//         error: error.message
//     });
//     }
// };

// export default isAuth;



import jwt from "jsonwebtoken";
import User from "../models/User.js";

const isAuth = async (req, res, next) => {
  try {
    // Get token from header or cookie safely
    let token;

    if (req.headers && req.headers.authorization) {
      token = req.headers.authorization.split(" ")[1]; // Bearer <token>
    } else if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return res.status(403).json({ message: "Unauthorized. No token provided." });
    }

    const decodedData = jwt.verify(token, process.env.JWT_SEC);

    if (!decodedData) {
      return res.status(401).json({ message: "Token expired or invalid" });
    }

    req.user = await User.findById(decodedData.id);
    console.log("Authenticated user:", req.user);
    if (!req.user) {
      return res.status(404).json({ message: "User not found" });
    }

    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: "Authentication failed", error: error.message });
  }
};

export default isAuth;


// import jwt from "jsonwebtoken";
// import User from "../models/User.js"; // adjust path if needed

// // Middleware to check if user is authenticated
// const isAuth = async (req, res, next) => {
//   try {
//     let token;

//     // 1️⃣ Check Authorization header
//     if (
//       req.headers.authorization &&
//       req.headers.authorization.startsWith("Bearer ")
//     ) {
//       token = req.headers.authorization.split(" ")[1];
//     }

//     // 2️⃣ If not in headers, check cookies
//     if (!token && req.cookies?.token) {
//       token = req.cookies.token;
//     }

//     // 3️⃣ If no token at all → reject
//     if (!token) {
//       return res.status(401).json({ message: "Please login" });
//     }

//     // 4️⃣ Verify token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // 5️⃣ Find user from DB and attach to req
//     req.user = await User.findById(decoded.id).select("-password");

//     if (!req.user) {
//       return res.status(401).json({ message: "User not found, please login" });
//     }

//     // 6️⃣ Continue to controller
//     next();
//   } catch (err) {
//     console.error("isAuth Error:", err.message);
//     return res.status(401).json({ message: "Invalid or expired token" });
//   }
// };

// export default isAuth;
