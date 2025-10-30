import React from "react";
import "./Cart.css";

function Cart({ cartItems, onClose, onRemove, onCheckout, onUpdate, children }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-overlay">
      <div className="cart">
        {/* 🔹 Close button */}
        <button className="close-btn" onClick={onClose}>❌</button>

        <h2>Your Cart</h2>

        {cartItems.length === 0 ? (
          <p>Your cart is empty 🛍️</p>
        ) : (
          <>
            {cartItems.map((item, index) => (
              <div key={index} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="item-details">
                  <p>{item.name}</p>
                  <p>₹{item.price}</p>
                </div>
                <button className="remove-btn" onClick={() => onRemove(index)}>
                  Remove
                </button>
              </div>
            ))}

            <h3>Total: ₹{total}</h3>

            {/* 👇 Optional name/email inputs (if passed as children) */}
            <div className="checkout-info">
              {children}
            </div>

            {/* ✨ New Update Button */}
            <button className="update-btn" onClick={onUpdate}>
              Update
            </button>

            <button className="checkout-btn" onClick={onCheckout}>
              Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
