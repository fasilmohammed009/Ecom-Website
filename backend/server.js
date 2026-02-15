const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// ✅ Default Home Route
app.get("/", (req, res) => {
  res.send("🚀 E-Commerce API is working!");
});

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/products"));
app.use("/api/cart", require("./routes/cart"));
app.use("/api/orders", require("./routes/order"));


// MongoDB
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ DB error", err));

// Start Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});



// {
//     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODVkNDBkYzY1MzMwMTUwMGNiZTQ5ZDEiLCJpc0FkbWluIjpmYWxzZSwiaWF0IjoxNzUwOTQyMDA3LCJleHAiOjE3NTEwMjg0MDd9.jEnt4wAJzJ_awI8Opnw36U3Oe4JjG2jVBFDQBbHCAQs"
// }