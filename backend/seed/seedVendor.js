import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.js";

dotenv.config();

export const seedVendors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const vendors = [
      { name: "Vendor One", email: "vendor1@example.com", password: "password1", role: "vendor" },
      { name: "Vendor Two", email: "vendor2@example.com", password: "password2", role: "vendor" },
      { name: "Vendor Three", email: "vendor3@example.com", password: "password3", role: "vendor" }
    ];

    // Insert vendors
    const createdVendors = await User.insertMany(vendors);

    console.log("Vendors seeded successfully:");
    createdVendors.forEach(v => console.log(`Name: ${v.name}, ID: ${v._id}`));

    process.exit();
  } catch (error) {
    console.error("Error seeding vendors:", error);
    process.exit(1);
  }
};

//seedVendors();
