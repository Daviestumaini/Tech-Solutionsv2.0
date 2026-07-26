import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap" style={{ textAlign: "center", padding: "60px 0" }}>
        <div className="eyebrow">404</div>
        <h2 style={{ marginTop: 8 }}>Page not found</h2>
        <div style={{ marginTop: 20 }}>
          <Link to="/">
            <button className="btn btn-outline">Back to home</button>
          </Link>
        </div>
      </div>
    </section>
  );
}
