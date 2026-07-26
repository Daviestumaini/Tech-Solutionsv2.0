import React from "react";
import { useLocation, Link, Navigate } from "react-router-dom";
import { formatKES } from "../data/format.js";

export default function OrderConfirmation() {
  const { state } = useLocation();
  const order = state?.order;

  if (!order) return <Navigate to="/" replace />;

  return (
    <section className="confirm-card">
      <div className="icon">✓</div>
      <h2>Order placed</h2>
      <p style={{ color: "var(--ink-soft)", marginTop: 12 }}>
        We've sent an STK push to <strong>{order.customer.phone}</strong> for{" "}
        <strong>{formatKES(order.total)}</strong>. Enter your M-Pesa PIN to complete payment.
      </p>
      <div className="confirm-id">Order ref: {order.id}</div>
      <div style={{ marginTop: 32 }}>
        <Link to="/shop">
          <button className="btn btn-outline">Continue shopping</button>
        </Link>
      </div>
    </section>
  );
}
