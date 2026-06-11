import User from "../models/User.js";
import TryCatch from "../utils/TryCatch.js"

export const loginUser = TryCatch(async(req,res)=>{
   const {email} = req.body;

   res.json(email);
});
export const getAll = TryCatch(async(req,res)=>{
   const users = await User.find();
   return res.status(200).json(users);
})
//export default loginUser;