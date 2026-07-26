import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { getProducts } from "../data/api.js";
import { FALLBACK_PRODUCTS, CATEGORIES } from "../data/products.js";

export default function Shop() {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "All";

  useEffect(() => {
    getProducts()
      .then((res) => setProducts(res.products))
      .catch(() => setProducts(FALLBACK_PRODUCTS));
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  function setCategory(cat) {
    if (cat === "All") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", cat);
    }
    setSearchParams(searchParams);
  }

  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>Shop</h2>
          <div className="filter-row">
            {["All", ...CATEGORIES].map((cat) => (
              <button
                key={cat}
                className={`chip ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">No products in this category yet.</div>
        ) : (
          <div className="grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
