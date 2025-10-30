import React, { useState } from "react";
import Header from "./components/Header";
import Cart from "./components/Cart";
import "./App.css";

const products = [
  {
    name: "T-Shirt",
    price: 499,
    image: "https://cdn.pixabay.com/photo/2023/05/06/01/33/t-shirt-7973394_1280.jpg",
  },
  {
    name: "Hoodie",
    price: 999,
    image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1072",
  },
  {
    name: "Bluetooth Speaker",
    price: 1799,
    image: "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1074",
  },
  {
    name: "Wireless Mouse",
    price: 699,
    image: "https://media.istockphoto.com/id/1458492520/photo/black-wireless-computer-mouse-isolated-on-white-background.jpg?s=1024x1024&w=is&k=20&c=A0nLdngIVADu5JWY1YX5ZpeaqqMaYIrCi1o1lUKPEHE=",
  },
  {
    name: "Coffee Mug",
    price: 299,
    image: "https://cdn.pixabay.com/photo/2020/11/30/07/55/mug-5790232_1280.jpg",
  },
  {
    name: "Backpack",
    price: 1499,
    image: "https://images.unsplash.com/photo-1622260614927-208cfe3f5cfd?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=2070",
  },
];

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [order, setOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [user, setUser] = useState({ name: "", email: "" });

  // Add item to cart
  const addToCart = (item) => {
    setCartItems([...cartItems, item]);
  };

  // Remove item from cart
  const removeFromCart = (index) => {
    const newCart = [...cartItems];
    newCart.splice(index, 1);
    setCartItems(newCart);
  };

  // Checkout function (now saves to MongoDB)
  const handleCheckout = async () => {
    if (!user.name || !user.email) {
      alert("Please enter your name and email before checkout!");
      return;
    }

    const total = cartItems.reduce((sum, item) => sum + item.price, 0);
    const now = new Date().toLocaleString();

    const orderData = {
      name: user.name,
      email: user.email,
      items: cartItems.map((i) => ({
        name: i.name,
        price: i.price,
        quantity: 1,
      })),
      total,
      date: now,
    };

    try {
      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        alert("✅ Order saved successfully!");
      } else {
        alert("⚠️ Failed to save order in database.");
      }
    } catch (error) {
      console.error("Error saving order:", error);
      alert("❌ Server error: could not save order.");
    }

    setOrder(orderData);
    setCartItems([]);
    setIsCartOpen(false);
    setUser({ name: "", email: "" });
  };

  return (
    <div className="App">
      {/* Header with cart count & search */}
      <Header
        cartCount={cartItems.length}
        onCartClick={() => setIsCartOpen(true)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {/* User details */}
      <div className="user-inputs">
        <input
          type="text"
          placeholder="Enter your name"
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Enter your email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />
      </div>

      {/* Product list with search */}
      <div className="product-grid">
        {products
          .filter((product) =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase())
          )
          .map((product, idx) => (
            <div className="product-card" key={idx}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <button onClick={() => addToCart(product)}>🛒 Add</button>
            </div>
          ))}
      </div>

      {/* Cart modal */}
      {isCartOpen && (
        <Cart
          cartItems={cartItems}
          onClose={() => setIsCartOpen(false)}
          onRemove={removeFromCart}
          onCheckout={handleCheckout}
        />
      )}

      {/* Order success message */}
      {order && (
        <div className="order-box">
          <h3>✅ Order Successful</h3>
          <p><b>Name:</b> {order.name}</p>
          <p><b>Email:</b> {order.email}</p>
          <p><b>Total:</b> ₹{order.total}</p>
          <p><b>Date:</b> {order.date}</p>
        </div>
      )}
    </div>
  );
}

export default App;
