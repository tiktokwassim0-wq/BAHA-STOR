create table if not exists store_config (
  id int primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);
-- RLS active et sans policy : personne ne peut lire/écrire directement depuis le navigateur.
-- Seule la fonction /api/config (avec la clé secrète) y accède.
alter table store_config enable row level security;

-- Commandes des clients
create table if not exists orders (
  id bigint generated always as identity primary key,
  ref text unique not null,
  created_at timestamptz default now(),
  name text,
  phone text,
  city text,
  address text,
  items jsonb not null,
  total numeric not null,
  status text not null default 'new'
);
alter table orders enable row level security;
