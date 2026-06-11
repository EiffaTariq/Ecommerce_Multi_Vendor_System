import express from 'express';
import isAuth from "../middleware/isAuth.js";
import { isVendor } from "../middleware/isVendor.js";
import { createProduct } from "../controllers/productController.js";
import { getAll } from '../controllers/user.js';


const router = express.Router();
router.get("/all", getAll);
//router.post("/products", isAuth, isVendor, createProduct);



//router.post('/user/login', loginUser);

export default router;