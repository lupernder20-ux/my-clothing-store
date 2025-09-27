import React from 'react';
import './Navbar.css';

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">🧥 MyClothingStore</div>
      <ul className="navbar-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">Shop</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
      <div className="navbar-cart">
        🛒 <span className="cart-count">{cartCount}</span>
      </div>
    </nav>
  );
}

export default Navbar;
