import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  category: { type: String },
  vendor: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // Which vendor owns this product
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
