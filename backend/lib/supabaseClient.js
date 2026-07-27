import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;

// If Supabase isn't configured, we export null and the data layer
// (lib/dataStore.js) falls back to the local JSON files. This keeps
// `npm run dev` working out of the box with zero setup, while still
// letting you flip on real persistence by filling in .env.
export const supabase =
  SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
        auth: { persistSession: false },
      })
    : null;

export const isSupabaseConfigured = Boolean(supabase);
