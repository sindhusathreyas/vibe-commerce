import React from "react";

export default function CheckoutModal({ user, setUser, confirm }) {
  return (
    <div className="checkout-modal">
      <h2>Checkout</h2>
      <input
        placeholder="Name"
        value={user.name}
        onChange={(e) => setUser({ ...user, name: e.target.value })}
      />
      <input
        placeholder="Email"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
      />
      <button onClick={confirm}>Confirm Purchase</button>
    </div>
  );
}
