import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { formatKES } from "../data/format.js";
import { createOrder } from "../data/api.js";

const PAY_METHODS = [
  { id: "mpesa", label: "M-Pesa" },
  { id: "airtel", label: "Airtel Money" },
  { id: "tkash", label: "T-Kash" },
];

export default function Checkout() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [paymentMethod, setPaymentMethod] = useState("mpesa");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <section className="section">
        <div className="wrap">
          <p>Your cart is empty.</p>
          <Link to="/shop">
            <span className="eyebrow">← Continue shopping</span>
          </Link>
        </div>
      </section>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await createOrder({
        items: items.map((i) => ({ id: i.id, qty: i.qty })),
        customer: form,
        paymentMethod,
      });
      clear();
      navigate("/order-confirmed", { state: { order: res.order } });
    } catch (err) {
      setError(err.message || "Something went wrong placing your order.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="section">
      <div className="wrap detail-grid">
        <div>
          <h2 style={{ marginBottom: 24 }}>Checkout</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Wanjiru"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">M-Pesa phone number</label>
              <input
                id="phone"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="0712345678"
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Delivery address</label>
              <textarea
                id="address"
                required
                rows={3}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Street, building, area — Nairobi"
              />
            </div>

            <div className="form-group">
              <label>Payment method</label>
              <div className="pay-options">
                {PAY_METHODS.map((m) => (
                  <div
                    key={m.id}
                    className={`pay-option ${paymentMethod === m.id ? "active" : ""}`}
                    onClick={() => setPaymentMethod(m.id)}
                  >
                    {m.label}
                  </div>
                ))}
              </div>
            </div>

            {error && <div className="form-error">{error}</div>}

            <button className="btn btn-primary btn-full" type="submit" disabled={submitting}>
              {submitting ? "Placing order…" : `Pay ${formatKES(total)}`}
            </button>
          </form>
        </div>

        <div>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Order summary</div>
          <div className="summary-card">
            {items.map((i) => (
              <div className="summary-row" key={i.id}>
                <span>{i.name} × {i.qty}</span>
                <span className="mono">{formatKES(i.price * i.qty)}</span>
              </div>
            ))}
            <div className="summary-row total">
              <span>Total</span>
              <span>{formatKES(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
