import React from "react";
import "./Header.css";

const Header = ({ cartCount, onCartClick, searchTerm, setSearchTerm }) => {
  return (
    <header className="header">
      <div className="logo">
        🛍️ <span>E Commerce cart</span>
      </div>

      <input
        type="text"
        placeholder="Search for a product..."
        className="search-bar"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="cart-icon" onClick={onCartClick}>
        🛒
        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
      </div>
    </header>
  );
};

export default Header;
