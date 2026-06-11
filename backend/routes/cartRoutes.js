// routes/cartRoutes.js
import express from "express";
import { addToCart, getCart, removeFromCart } from "../controllers/cartController.js";
import isAuth from "../middleware/isAuth.js";

const router = express.Router();

router.post("/cart", isAuth, addToCart);           // Add product
router.get("/get", isAuth, getCart);             // View cart
router.delete("/cart/:productId", isAuth, removeFromCart); // Remove product

export default router;
