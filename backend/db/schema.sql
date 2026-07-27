-- Tech Solutions — Supabase schema
-- Run this in the Supabase SQL editor (or via `supabase db push`).

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------
-- products
-- ---------------------------------------------------------------
create table if not exists products (
  id text primary key,                 -- e.g. "ts-001"
  name text not null,
  category text not null,
  brand text not null,
  price integer not null,              -- KES, whole shillings
  compare_at_price integer,
  stock integer not null default 0,
  specs jsonb not null default '{}',   -- { "cpu": "...", "ram": "...", ... }
  tag text,                            -- "New" | "Sale" | "Best Seller" | null
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_idx on products (category);

-- ---------------------------------------------------------------
-- orders
-- ---------------------------------------------------------------
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  status text not null default 'pending_payment',
  -- pending_payment | paid | failed | fulfilled | cancelled

  payment_method text not null default 'mpesa',
  -- mpesa | airtel | tkash

  -- Populated once you wire up a real gateway (Pesapal / DPO / Daraja),
  -- mirrors the column naming used in the other Tech Solutions stack.
  pesapal_order_tracking_id text,
  payment_reference text,

  customer_name text not null,
  customer_phone text not null,
  customer_address text not null,

  items jsonb not null,                -- [{ id, name, price, qty }]
  total integer not null,              -- KES

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_status_idx on orders (status);
create index if not exists orders_created_at_idx on orders (created_at desc);

-- ---------------------------------------------------------------
-- updated_at trigger
-- ---------------------------------------------------------------
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists products_set_updated_at on products;
create trigger products_set_updated_at
  before update on products
  for each row execute function set_updated_at();

drop trigger if exists orders_set_updated_at on orders;
create trigger orders_set_updated_at
  before update on orders
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------
-- Row Level Security
-- The backend talks to Supabase with the service role key (bypasses RLS),
-- so these policies matter mainly if you ever call Supabase directly
-- from the frontend with the anon key.
-- ---------------------------------------------------------------
alter table products enable row level security;
alter table orders enable row level security;

drop policy if exists "Public can read products" on products;
create policy "Public can read products"
  on products for select
  using (true);

-- No public insert/update/delete policies on products or orders —
-- writes should go through the backend (service role) only.
