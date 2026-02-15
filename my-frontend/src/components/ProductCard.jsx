import React from "react";
import axios from "axios";

const ProductCard = ({ product }) => {
  const userId = localStorage.getItem("userId");

  const handleAddToCart = async () => {
    try {
      await axios.post("http://localhost:5000/api/cart", {
        userId,
        productId: product._id,
        quantity: 1,
      });
      alert("✅ Product added to cart!");
    } catch (err) {
      console.error("❌ Failed to add to cart:", err);
      alert("❌ Failed to add to cart.");
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p className="text-gray-600">₹{product.price}</p>
      <button
        onClick={handleAddToCart}
        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
