const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { addProduct, getAllProducts, updateProduct, deleteProduct } = require("../controllers/productController");

router.get("/", getAllProducts);
router.post("/", authMiddleware, addProduct);
router.put("/:id", authMiddleware, updateProduct);
router.delete("/:id", authMiddleware, deleteProduct);

module.exports = router;
