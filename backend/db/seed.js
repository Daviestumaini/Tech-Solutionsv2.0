// Pushes backend/data/products.json into Supabase.
// Usage: npm run seed   (requires SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY in .env)

import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function seed() {
  if (!isSupabaseConfigured) {
    console.error(
      "Supabase isn't configured. Fill in SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env first."
    );
    process.exit(1);
  }

  const raw = await readFile(
    path.join(__dirname, "..", "data", "products.json"),
    "utf-8"
  );
  const products = JSON.parse(raw);

  const rows = products.map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    brand: p.brand,
    price: p.price,
    compare_at_price: p.compareAtPrice,
    stock: p.stock,
    specs: p.specs,
    tag: p.tag,
    image_url: p.image || null,
  }));

  const { error, count } = await supabase
    .from("products")
    .upsert(rows, { onConflict: "id", count: "exact" });

  if (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }

  console.log(`Seeded ${rows.length} products into Supabase.`);
}

seed();
