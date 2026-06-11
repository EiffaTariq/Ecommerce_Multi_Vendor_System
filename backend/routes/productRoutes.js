import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  searchProductsByName,
  updateProduct,
  deleteProduct
} from "../controllers/productController.js";
import { isVendor } from "../middleware/isVendor.js";
import isAuth from "../middleware/isAuth.js";
import isAdmin from "../middleware/isAdmin.js";
const router = express.Router();

// Public
router.get("/", getAllProducts);
router.get("/search", searchProductsByName);
router.get("/:id", getProductById);
// Admin only
//router.post("/", createProduct);
router.post("/products", isAuth,isAdmin, createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);


//vendor

router.post("/products", isAuth, isVendor, createProduct);
export default router;
