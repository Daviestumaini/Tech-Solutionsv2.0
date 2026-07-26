import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import CategoryGlyph from "../components/CategoryGlyph.jsx";
import { formatKES } from "../data/format.js";
import { getProduct } from "../data/api.js";
import { FALLBACK_PRODUCTS } from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(
    FALLBACK_PRODUCTS.find((p) => p.id === id) || null
  );
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    getProduct(id)
      .then((res) => setProduct(res.product))
      .catch(() => {
        const local = FALLBACK_PRODUCTS.find((p) => p.id === id);
        if (local) setProduct(local);
        else setNotFound(true);
      });
  }, [id]);

  if (notFound) {
    return (
      <section className="section">
        <div className="wrap">
          <p>Product not found.</p>
          <Link to="/shop">
            <span className="eyebrow">← Back to shop</span>
          </Link>
        </div>
      </section>
    );
  }

  if (!product) return null;

  return (
    <section className="section">
      <div className="wrap detail-grid">
        <div className="ticket-media" style={{ aspectRatio: "1 / 1" }}>
          {product.tag && (
            <span className={`ticket-tag ${product.tag === "Sale" ? "sale" : ""}`}>
              {product.tag}
            </span>
          )}
          <CategoryGlyph category={product.category} />
        </div>

        <div>
          <div className="eyebrow">{product.category} · {product.brand}</div>
          <h1 style={{ fontSize: 30, marginTop: 8 }}>{product.name}</h1>

          <div className="price" style={{ fontSize: 22, marginTop: 16 }}>
            {product.compareAtPrice && (
              <span className="strike">{formatKES(product.compareAtPrice)}</span>
            )}
            {formatKES(product.price)}
          </div>

          <p style={{ color: "var(--ink-soft)", marginTop: 12 }}>
            {product.stock > 0
              ? `In stock — ${product.stock} units available in Nairobi.`
              : "Currently out of stock."}
          </p>

          <div className="summary-card" style={{ marginTop: 24 }}>
            <div className="eyebrow" style={{ marginBottom: 10 }}>Specifications</div>
            {Object.entries(product.specs || {}).map(([key, value]) => (
              <div className="summary-row" key={key}>
                <span style={{ textTransform: "capitalize", color: "var(--ink-soft)" }}>{key}</span>
                <span className="mono">{value}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <button
              className="btn btn-primary"
              disabled={product.stock === 0}
              onClick={() => addItem(product)}
            >
              Add to cart
            </button>
            <button
              className="btn btn-outline"
              onClick={() => {
                addItem(product);
                navigate("/checkout");
              }}
              disabled={product.stock === 0}
            >
              Buy now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
