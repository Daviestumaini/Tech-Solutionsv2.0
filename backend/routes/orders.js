import { Router } from "express";
import { createOrder, getOrderById } from "../lib/dataStore.js";

const router = Router();

function isValidKenyanPhone(phone) {
  return /^(?:\+254|0)7\d{8}$/.test(phone) || /^(?:\+254|0)1\d{8}$/.test(phone);
}

// POST /api/orders  { items: [{id, qty}], customer: {name, phone, address}, paymentMethod }
router.post("/", async (req, res) => {
  try {
    const { items, customer, paymentMethod } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Order must include at least one item" });
    }
    if (!customer?.name || !customer?.phone || !customer?.address) {
      return res.status(400).json({ error: "Customer name, phone, and address are required" });
    }
    if (!isValidKenyanPhone(customer.phone)) {
      return res.status(400).json({ error: "Enter a valid Kenyan phone number, e.g. 0712345678" });
    }

    const order = await createOrder({ items, customer, paymentMethod });

    // NOTE: this simulates an STK push acknowledgement.
    // Swap this block for a real Pesapal / DPO / Daraja API call when ready,
    // and persist the resulting tracking ID onto the order
    // (pesapal_order_tracking_id / payment_reference columns are already
    // in the Supabase schema for this).
    res.status(201).json({
      order,
      payment: {
        message: `STK push simulated for ${customer.phone}. Wire up Pesapal or DPO here.`,
        reference: order.id,
      },
    });
  } catch (err) {
    res.status(400).json({ error: err.message || "Could not create order" });
  }
});

// GET /api/orders/:id
router.get("/:id", async (req, res) => {
  try {
    const order = await getOrderById(req.params.id);
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.json({ order });
  } catch (err) {
    res.status(500).json({ error: err.message || "Could not load order" });
  }
});

export default router;
