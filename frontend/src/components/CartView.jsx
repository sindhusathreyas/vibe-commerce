import React from "react";

export default function CartView({ cart, total, updateQty, removeItem, checkout }) {
  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cart.map((item) => (
        <div key={item._id} className="cart-item">
          <span>
            {item.productId.name} - ₹{item.productId.price}
          </span>
          <input
            type="number"
            min="1"
            value={item.qty}
            onChange={(e) => updateQty(item._id, e.target.value)}
          />
          <button onClick={() => removeItem(item._id)}>❌</button>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>
      <button onClick={checkout}>Checkout</button>
    </div>
  );
}
