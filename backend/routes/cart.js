const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");

// 🛒 Get Cart by User ID with Product Details
router.get("/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId }).populate("products.productId"); // 💡 Populate product info
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }
    res.json(cart);
  } catch (err) {
    console.error("Error fetching cart:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

// Add this in your cartRoutes.js file
// router.post("/test-add", async (req, res) => {
//   const userId = "685d40dc653301500cbe49d1"; // Your ID
//   const productId = "PUT_YOUR_PRODUCT_ID_HERE"; // Use existing product ID

//   const cart = await Cart.findOne({ userId });
//   cart.products.push({ productId, quantity: 1 });
//   await cart.save();

//   res.send("Product added");
// });

module.exports = router;
