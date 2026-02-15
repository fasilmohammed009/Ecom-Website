// // src/pages/Cart.jsx
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Cart = () => {
//   const [cart, setCart] = useState(null);
//   const userId = localStorage.getItem("userId");

//   useEffect(() => {
//     const fetchCart = async () => {
//       try {
//         const res = await axios.get(`http://localhost:5000/api/cart/${userId}`);
//         setCart(res.data);
//       } catch (err) {
//         console.error("Failed to fetch cart:", err);
//       }
//     };

//     fetchCart();
//   }, [userId]);

//   const handleRemove = async (productId) => {
//     try {
//       await axios.delete(`http://localhost:5000/api/cart/${userId}/${productId}`);
//       setCart((prev) => ({
//         ...prev,
//         products: prev.products.filter((p) => p.productId._id !== productId),
//       }));
//     } catch (err) {
//       console.error("Failed to remove item:", err);
//     }
//   };

//   if (!cart) return <p className="p-4">Loading cart...</p>;

//   return (
//     <div className="p-8 min-h-screen bg-gray-100">
//       <h2 className="text-2xl font-bold mb-6">🛒 Your Cart</h2>
//       {cart.products.length === 0 ? (
//         <p>No items in cart.</p>
//       ) : (
//         <div className="grid gap-4">
//           {cart.products.map((item) => (
//             <div key={item.productId._id} className="bg-white p-4 shadow rounded flex justify-between items-center">
//               <div>
//                 <h3 className="text-lg font-semibold">{item.productId.name}</h3>
//                 <p>Quantity: {item.quantity}</p>
//               </div>
//               <button
//                 className="text-red-600 border px-3 py-1 rounded hover:bg-red-100"
//                 onClick={() => handleRemove(item.productId._id)}
//               >
//                 Remove
//               </button>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Cart;

// import React from "react";

// const Cart = () => {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-yellow-100">
//       <h1 className="text-3xl font-bold text-yellow-700">🛒 This is your Cart Page</h1>
//     </div>
//   );
// };

// export default Cart;


import React, { useEffect, useState } from "react";
import axios from "axios";

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/cart/${userId}`);
        setCart(res.data);
      } catch (err) {
        console.error("❌ Failed to fetch cart:", err);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchCart();
    } else {
      console.warn("No user ID found in localStorage.");
      setLoading(false);
    }
  }, [userId]);

  const handleRemove = async (productId) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/${userId}/${productId}`);
      setCart((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.productId._id !== productId),
      }));
    } catch (err) {
      console.error("❌ Failed to remove item:", err);
    }
  };

  if (loading) return <p className="p-4">Loading cart...</p>;
  if (!cart) return <p className="p-4">Cart not available.</p>;

  return (
    <div className="p-8 min-h-screen bg-gray-100">
      <h2 className="text-2xl font-bold mb-6">🛒 Your Cart</h2>
      {cart.products.length === 0 ? (
        <p className="text-gray-600">No items in cart.</p>
      ) : (
        <div className="grid gap-4">
          {cart.products.map((item) => (
            <div
              key={item.productId._id}
              className="bg-white p-4 shadow rounded flex justify-between items-center"
            >
              <div>
                <h3 className="text-lg font-semibold">{item.productId.name}</h3>
                <p>Quantity: {item.quantity}</p>
              </div>
              <button
                className="text-red-600 border px-3 py-1 rounded hover:bg-red-100"
                onClick={() => handleRemove(item.productId._id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;
