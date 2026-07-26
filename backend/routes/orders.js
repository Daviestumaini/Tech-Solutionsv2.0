import { Router } from "express";
import { randomUUID } from "crypto";
import { readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ORDERS_PATH = path.join(__dirname, "..", "data", "orders.json");

const router = Router();

async function loadOrders() {
  const raw = await readFile(ORDERS_PATH, "utf-8");
  return JSON.parse(raw);
}

async function saveOrders(orders) {
  await writeFile(ORDERS_PATH, JSON.stringify(orders, null, 2));
}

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

    const productsRaw = await readFile(
      path.join(__dirname, "..", "data", "products.json"),
      "utf-8"
    );
    const products = JSON.parse(productsRaw);

    let total = 0;
    const lineItems = items.map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) throw new Error(`Unknown product: ${item.id}`);
      const qty = Math.max(1, Number(item.qty) || 1);
      total += product.price * qty;
      return { id: product.id, name: product.name, price: product.price, qty };
    });

    const order = {
      id: randomUUID(),
      status: "pending_payment",
      paymentMethod: paymentMethod || "mpesa",
      customer,
      items: lineItems,
      total,
      createdAt: new Date().toISOString(),
    };

    const orders = await loadOrders();
    orders.push(order);
    await saveOrders(orders);

    // NOTE: this simulates an STK push acknowledgement.
    // Swap this block for a real Pesapal / DPO / Daraja API call when ready.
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
  const orders = await loadOrders();
  const order = orders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json({ order });
});

export default router;
