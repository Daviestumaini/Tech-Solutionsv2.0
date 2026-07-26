import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { getProducts } from "../data/api.js";
import { FALLBACK_PRODUCTS, CATEGORIES } from "../data/products.js";

export default function Home() {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const navigate = useNavigate();

  useEffect(() => {
    getProducts()
      .then((res) => setProducts(res.products))
      .catch(() => setProducts(FALLBACK_PRODUCTS));
  }, []);

  const featured = products.filter((p) => p.tag).slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="terminal">
            <span>&gt; browsing_category: phones / laptops / audio / wearables</span>
            <span className="cursor" />
          </div>
          <h1>Electronics that arrive the same day, priced straight.</h1>
          <p className="sub">
            Tech Solutions stocks phones, laptops, and accessories in Nairobi.
            No haggling, no hidden fees — pay by M-Pesa at checkout.
          </p>
          <div className="hero-actions">
            <Link to="/shop">
              <button className="btn btn-primary">Shop all products</button>
            </Link>
            <a href="#featured">
              <button className="btn btn-outline">See what's new</button>
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <div className="num">24hr</div>
              <div className="label">Nairobi delivery</div>
            </div>
            <div>
              <div className="num">M-Pesa</div>
              <div className="label">Airtel Money · T-Kash</div>
            </div>
            <div>
              <div className="num">12mo</div>
              <div className="label">Warranty on devices</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Shop by category</h2>
          </div>
          <div className="cat-strip">
            {CATEGORIES.map((cat, i) => (
              <div
                className="cat-cell"
                key={cat}
                onClick={() => navigate(`/shop?category=${cat}`)}
              >
                <div className="n">{String(i + 1).padStart(2, "0")}</div>
                <div className="t">{cat}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="featured">
        <div className="wrap">
          <div className="section-head">
            <h2>Featured right now</h2>
            <Link to="/shop">
              <span className="eyebrow">View all →</span>
            </Link>
          </div>
          <div className="grid">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
