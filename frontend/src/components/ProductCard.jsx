import React from "react";
import { Link } from "react-router-dom";
import CategoryGlyph from "./CategoryGlyph.jsx";
import { formatKES } from "../data/format.js";
import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const specEntries = Object.entries(product.specs || {}).slice(0, 3);

  return (
    <div className="ticket">
      <Link to={`/product/${product.id}`}>
        <div className="ticket-media">
          {product.tag && (
            <span className={`ticket-tag ${product.tag === "Sale" ? "sale" : ""}`}>
              {product.tag}
            </span>
          )}
          <CategoryGlyph category={product.category} />
        </div>
      </Link>

      <div className="ticket-perf" />

      <div className="ticket-body">
        <div className="ticket-cat">{product.category} · {product.brand}</div>
        <Link to={`/product/${product.id}`}>
          <div className="ticket-name">{product.name}</div>
        </Link>

        <div className="ticket-specs">
          {specEntries.map(([key, value]) => (
            <span key={key}>{value}</span>
          ))}
        </div>

        <div className="ticket-footer">
          <div className="price">
            {product.compareAtPrice && (
              <span className="strike">{formatKES(product.compareAtPrice)}</span>
            )}
            {formatKES(product.price)}
          </div>
          <button
            className="add-btn"
            aria-label={`Add ${product.name} to cart`}
            onClick={() => addItem(product)}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
