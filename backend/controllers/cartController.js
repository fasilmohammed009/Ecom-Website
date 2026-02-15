const Cart = require("../models/Cart");
const Product = require("../models/Product");
const getCart = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Try to find existing cart
    let cart = await Cart.findOne({ userId }).populate("products.productId", "name");

    // If no cart found, create empty cart for this user
    if (!cart) {
      cart = new Cart({ userId, products: [] });
      await cart.save();
    }

    res.json(cart);
  } catch (err) {
    console.error("Error in getCart:", err);
    res.status(500).json({ error: "Server error" });
  }
};

const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      // Create a new cart
      cart = new Cart({
        userId,
        products: [{ productId, quantity }],
      });
    } else {
      // Check if product already exists
      const existingProduct = cart.products.find(
        (p) => p.productId.toString() === productId
      );

      if (existingProduct) {
        existingProduct.quantity += quantity;
      } else {
        cart.products.push({ productId, quantity });
      }
    }

    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    console.error("❌ Add to cart error:", err);
    res.status(500).json({ message: "Server error adding to cart" });
  }
};

const removeFromCart = async (req, res) => {
  const { userId, productId } = req.params;

  try {
    const cart = await Cart.findOne({ userId });

    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.products = cart.products.filter(
      (p) => p.productId.toString() !== productId
    );

    await cart.save();

    res.status(200).json({ message: "Product removed", cart });
  } catch (err) {
    console.error("Error removing from cart:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


module.exports = {
  addToCart,
  getCart,
  removeFromCart,
};
