import User from '../models/User.js';

export const isVendor = async (req, res, next) => {
  try {
    //islogged in
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized. Please login first." });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    //checking role
    if (user.role === "vendor") {
      return next();
    }

    //checking through id
    if (user.vendorId || user.email.endsWith("@vendor.com")) {
      return next();
    }

    return res.status(403).json({ message: "Access denied. Vendor only route." });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};
