import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { formatKES } from "../data/format.js";
import CategoryGlyph from "./CategoryGlyph.jsx";

export default function CartDrawer({ open, onClose }) {
  const { items, total, increment, decrement, removeItem } = useCart();

  if (!open) return null;

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="drawer" role="dialog" aria-label="Shopping cart">
        <div className="drawer-head">
          <h3>Your cart</h3>
          <button className="drawer-close" onClick={onClose} aria-label="Close cart">
            ×
          </button>
        </div>

        <div className="drawer-items">
          {items.length === 0 && (
            <div className="empty-state">Cart is empty. Add something from the shop.</div>
          )}

          {items.map((item) => (
            <div className="cart-row" key={item.id}>
              <div className="cart-row-media">
                <CategoryGlyph category={item.category} />
              </div>
              <div className="cart-row-body">
                <div className="cart-row-name">{item.name}</div>
                <div className="cart-row-meta">
                  <button className="qty-btn" onClick={() => decrement(item.id)} aria-label="Decrease quantity">
                    −
                  </button>
                  {item.qty}
                  <button className="qty-btn" onClick={() => increment(item.id)} aria-label="Increase quantity">
                    +
                  </button>
                  <span>{formatKES(item.price * item.qty)}</span>
                  <button className="remove-link" onClick={() => removeItem(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-total">
              <span>Subtotal</span>
              <span>{formatKES(total)}</span>
            </div>
            <Link to="/checkout" onClick={onClose}>
              <button className="btn btn-primary btn-full">Checkout</button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
