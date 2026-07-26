import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar({ onOpenCart }) {
  const { count } = useCart();

  return (
    <header className="navbar">
      <div className="wrap">
        <Link to="/" className="brand">
          <span className="dot" />
          Tech Solutions
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
            Home
          </NavLink>
          <NavLink to="/shop" className={({ isActive }) => (isActive ? "active" : "")}>
            Shop
          </NavLink>
        </nav>

        <div className="nav-right">
          <button className="cart-btn" onClick={onOpenCart} aria-label="Open cart">
            Cart
            {count > 0 && <span className="cart-count">{count}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
