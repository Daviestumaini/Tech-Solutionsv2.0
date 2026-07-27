import { Router } from "express";
import { listProducts, getProductById } from "../lib/dataStore.js";

const router = Router();

// GET /api/products?category=Phones&q=nova
router.get("/", async (req, res) => {
  try {
    const { category, q } = req.query;
    const products = await listProducts({ category, q });
    res.json({ count: products.length, products });
  } catch (err) {
    res.status(500).json({ error: err.message || "Could not load products" });
  }
});

// GET /api/products/:id
router.get("/:id", async (req, res) => {
  try {
    const product = await getProductById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json({ product });
  } catch (err) {
    res.status(500).json({ error: err.message || "Could not load product" });
  }
});

export default router;
