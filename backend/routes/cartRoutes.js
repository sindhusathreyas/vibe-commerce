const express = require("express");
const router = express.Router();
const CartItem = require("../models/CartItem");
const Product = require("../models/Product");

// Get cart items
router.get("/", async (req, res) => {
  const cart = await CartItem.find().populate("productId");
  const total = cart.reduce(
    (sum, item) => sum + item.productId.price * item.qty,
    0
  );
  res.json({ cart, total });
});

// Add item
router.post("/", async (req, res) => {
  const { productId, qty } = req.body;
  let existing = await CartItem.findOne({ productId });
  if (existing) existing.qty += qty;
  else existing = new CartItem({ productId, qty });
  await existing.save();
  res.json({ message: "Item added to cart" });
});

// Update quantity
router.put("/:id", async (req, res) => {
  const { qty } = req.body;
  await CartItem.findByIdAndUpdate(req.params.id, { qty });
  res.json({ message: "Quantity updated" });
});

// Remove item
router.delete("/:id", async (req, res) => {
  await CartItem.findByIdAndDelete(req.params.id);
  res.json({ message: "Item removed" });
});

// Checkout mock
router.post("/checkout", async (req, res) => {
  const { name, email } = req.body;
  const cart = await CartItem.find().populate("productId");
  const total = cart.reduce(
    (sum, item) => sum + item.productId.price * item.qty,
    0
  );
  const receipt = { name, email, total, date: new Date().toLocaleString() };
  await CartItem.deleteMany();
  res.json(receipt);
});

module.exports = router;
