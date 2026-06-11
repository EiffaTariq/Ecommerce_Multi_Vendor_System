// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//       email: {
//         type: String,
//         required: true,
//         unique: true,
//     },
//     role:{
//         type:String,
//         default:"user",
//         required:true,

//     },
// },
// {
//     timestamps:true,
// }
// );

// export const User = mongoose.model("User", userSchema);


// const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   role: { type: String, enum: ["customer", "vendor", "admin"], default: "customer" },
//   cart: [
//     {
//       productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
//       quantity: { type: Number, default: 1 }
//     }
//   ]
// }, { timestamps: true });

// module.exports = mongoose.model("User", userSchema);


import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ["customer", "vendor", "admin"], 
    default: "customer" 
  },

  // Cart (only relevant for customers)
  cart: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      quantity: { type: Number, default: 1 }
    }
  ],

  // Vendor-specific details
  vendorDetails: {
    shopName: { type: String },
    address: { type: String },
    phone: { type: String }
  },

  // Orders placed or received (role-based usage)
  orders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }]

}, { timestamps: true });

export default mongoose.model("User", userSchema);
