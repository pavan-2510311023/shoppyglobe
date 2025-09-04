import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "../redux/cartSlice";
import "./Navbar.css"; // optional if you want separate file, else it uses index.css

export default function Navbar() {
  const cartCount = useSelector(selectCartCount);

  return (
    <header className="navbar">
      {/* Logo */}
      <Link to="/" className="navbar-logo">
        ShoppyGlobe
      </Link>

      {/* Search */}
      <div className="navbar-search">
        <input type="text" placeholder="Search products" />
        <button>🔍</button>
      </div>

      {/* Links */}
      <nav className="navbar-links">
        <Link to="/login">Sign In</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/cart">
          Cart 🛒 <span>({cartCount})</span>
        </Link>
      </nav>
    </header>
  );
}
