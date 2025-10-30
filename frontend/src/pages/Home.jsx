import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import CartView from "../components/CartView";
import CheckoutModal from "../components/CheckoutModal";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [showCheckout, setShowCheckout] = useState(false);
  const [user, setUser] = useState({ name: "", email: "" });
  const [receipt, setReceipt] = useState(null);

  const API = "http://localhost:5000/api";

  const loadProducts = async () => {
    const res = await axios.get(`${API}/products`);
    setProducts(res.data);
  };

  const loadCart = async () => {
    const res = await axios.get(`${API}/cart`);
    setCart(res.data.cart);
    setTotal(res.data.total);
  };

  useEffect(() => {
    loadProducts();
    loadCart();
  }, []);

  const addToCart = async (id) => {
    await axios.post(`${API}/cart`, { productId: id, qty: 1 });
    loadCart();
  };

  const updateQty = async (id, qty) => {
    await axios.put(`${API}/cart/${id}`, { qty });
    loadCart();
  };

  const removeItem = async (id) => {
    await axios.delete(`${API}/cart/${id}`);
    loadCart();
  };

  const confirmCheckout = async () => {
    const res = await axios.post(`${API}/cart/checkout`, user);
    setReceipt(res.data);
    setShowCheckout(false);
  };

  return (
    <div className="container">
      <h1>🛍️ Vibe Commerce</h1>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} addToCart={addToCart} />
        ))}
      </div>

      <CartView
        cart={cart}
        total={total}
        updateQty={updateQty}
        removeItem={removeItem}
        checkout={() => setShowCheckout(true)}
      />

      {showCheckout && (
        <CheckoutModal user={user} setUser={setUser} confirm={confirmCheckout} />
      )}

      {receipt && (
        <div className="receipt">
          <h3>✅ Order Successful</h3>
          <p>Name: {receipt.name}</p>
          <p>Email: {receipt.email}</p>
          <p>Total: ₹{receipt.total}</p>
          <p>Date: {receipt.date}</p>
        </div>
      )}
    </div>
  );
}
