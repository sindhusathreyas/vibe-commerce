const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// Get all products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Seed 6 demo products if DB empty
router.get("/seed", async (req, res) => {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany([
      {
        name: "Vibe T-Shirt",
        price: 499,
        category: "Apparel",
        image: "https://via.placeholder.com/150",
      },
      {
        name: "Vibe Hoodie",
        price: 999,
        category: "Apparel",
        image: "https://via.placeholder.com/150",
      },
      {
        name: "Bluetooth Speaker",
        price: 1799,
        category: "Electronics",
        image: "https://via.placeholder.com/150",
      },
      {
        name: "Wireless Mouse",
        price: 699,
        category: "Electronics",
        image: "https://via.placeholder.com/150",
      },
      {
        name: "Coffee Mug",
        price: 299,
        category: "Accessories",
        image: "https://via.placeholder.com/150",
      },
      {
        name: "Backpack",
        price: 1499,
        category: "Accessories",
        image: "https://via.placeholder.com/150",
      },
    ]);
  }
  res.json({ message: "Products seeded" });
});

module.exports = router;
