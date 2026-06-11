import Product from "../models/Product.js";
import {seedVendors} from "../seed/seedVendor.js";
// ✅ Create Product (Admin)
export const createProduct = async (req, res) => {
  try {
    const { name, description, price, stock, category, vendor } = req.body;

    const product = new Product({
      name,
      description,
      price,
      stock,
      category,
      vendor
    });

    await product.save();

    res.status(201).json({
      message: "Product created successfully",
      product
    });
  } catch (err) {
    console.error("Create Product Error:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};


// export const createProduct = async (req, res) => {
//   try {
//     const { name, description, price, stock, category, vendor } = req.body;

//     // make sure vendor exists
//     const existingVendor = await Vendor.findById(vendor);
//     if (!existingVendor) {
//       return res.status(400).json({ message: "Invalid vendor ID" });
//     }

//     const product = new Product({
//       name,
//       description,
//       price,
//       stock,
//       category,
//       vendor
//     });

//     await product.save();

//     res.status(201).json({
//       message: "Product created successfully",
//       product
//     });
//   } catch (err) {
//     console.error("Create Product Error:", err);
//     res.status(500).json({ message: "Something went wrong" });
//   }
// };

// ✅ Get all products (Public)
//chal raha
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("vendor", "name email");
    res.status(200).json(products);
  } catch (err) {
    console.error("Get Products Error:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// ✅ Get single product by ID (Public)
//chal raha
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("vendor", "name email");
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (err) {
    console.error("Get Product Error:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// ✅ Search products by name (Public)

export const searchProductsByName = async (req, res) => {
  try {
    const { name } = req.query;
    const products = await Product.find({
      name: { $regex: name, $options: "i" } // case-insensitive
    });

    res.status(200).json(products);
  } catch (err) {
    console.error("Search Product Error:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// ✅ Update product (Admin)
export const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct
    });
  } catch (err) {
    console.error("Update Product Error:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// ✅ Delete product (Admin)
export const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      message: "Product deleted successfully",
      product: deletedProduct
    });
  } catch (err) {
    console.error("Delete Product Error:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};
