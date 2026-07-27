import { randomUUID } from "crypto";
import { readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { supabase, isSupabaseConfigured } from "./supabaseClient.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PRODUCTS_PATH = path.join(__dirname, "..", "data", "products.json");
const ORDERS_PATH = path.join(__dirname, "..", "data", "orders.json");

// ---------------------------------------------------------------
// shape helpers — keep the API response the same regardless of
// which backend (Supabase or local JSON) actually served the data
// ---------------------------------------------------------------
function fromSupabaseProduct(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    brand: row.brand,
    price: row.price,
    compareAtPrice: row.compare_at_price,
    stock: row.stock,
    specs: row.specs,
    tag: row.tag,
    image: row.image_url,
  };
}

function fromSupabaseOrder(row) {
  return {
    id: row.id,
    status: row.status,
    paymentMethod: row.payment_method,
    pesapalOrderTrackingId: row.pesapal_order_tracking_id,
    paymentReference: row.payment_reference,
    customer: {
      name: row.customer_name,
      phone: row.customer_phone,
      address: row.customer_address,
    },
    items: row.items,
    total: row.total,
    createdAt: row.created_at,
  };
}

// ---------------------------------------------------------------
// products
// ---------------------------------------------------------------
export async function listProducts({ category, q } = {}) {
  if (isSupabaseConfigured) {
    let query = supabase.from("products").select("*").order("created_at");
    if (category) query = query.ilike("category", category);
    if (q) query = query.or(`name.ilike.%${q}%,brand.ilike.%${q}%`);

    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return data.map(fromSupabaseProduct);
  }

  const raw = await readFile(PRODUCTS_PATH, "utf-8");
  let products = JSON.parse(raw);
  if (category) {
    products = products.filter(
      (p) => p.category.toLowerCase() === String(category).toLowerCase()
    );
  }
  if (q) {
    const term = String(q).toLowerCase();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) || p.brand.toLowerCase().includes(term)
    );
  }
  return products;
}

export async function getProductById(id) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data ? fromSupabaseProduct(data) : null;
  }

  const raw = await readFile(PRODUCTS_PATH, "utf-8");
  const products = JSON.parse(raw);
  return products.find((p) => p.id === id) || null;
}

// ---------------------------------------------------------------
// orders
// ---------------------------------------------------------------
export async function createOrder({ items, customer, paymentMethod }) {
  const allProducts = await listProducts();

  let total = 0;
  const lineItems = items.map((item) => {
    const product = allProducts.find((p) => p.id === item.id);
    if (!product) throw new Error(`Unknown product: ${item.id}`);
    const qty = Math.max(1, Number(item.qty) || 1);
    total += product.price * qty;
    return { id: product.id, name: product.name, price: product.price, qty };
  });

  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from("orders")
      .insert({
        status: "pending_payment",
        payment_method: paymentMethod || "mpesa",
        customer_name: customer.name,
        customer_phone: customer.phone,
        customer_address: customer.address,
        items: lineItems,
        total,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return fromSupabaseOrder(data);
  }

  const order = {
    id: randomUUID(),
    status: "pending_payment",
    paymentMethod: paymentMethod || "mpesa",
    customer,
    items: lineItems,
    total,
    createdAt: new Date().toISOString(),
  };

  const raw = await readFile(ORDERS_PATH, "utf-8");
  const orders = JSON.parse(raw);
  orders.push(order);
  await writeFile(ORDERS_PATH, JSON.stringify(orders, null, 2));

  return order;
}

export async function getOrderById(id) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data ? fromSupabaseOrder(data) : null;
  }

  const raw = await readFile(ORDERS_PATH, "utf-8");
  const orders = JSON.parse(raw);
  return orders.find((o) => o.id === id) || null;
}
