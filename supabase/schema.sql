-- Ledger Quest — Supabase real: Auth + datos compartidos + Realtime
-- Ejecuta este archivo en Supabase Dashboard > SQL Editor.
-- Después crea los 3 usuarios en Authentication > Users:
--   jhosue@ledgerquest.local
--   linda@ledgerquest.local
--   steven@ledgerquest.local

-- =========================================================
-- Perfiles conectados a Supabase Auth
-- =========================================================
create table if not exists public.ledger_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  email text unique,
  last_seen timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.ledger_profiles enable row level security;

drop policy if exists ledger_profiles_select_authenticated on public.ledger_profiles;
drop policy if exists ledger_profiles_insert_self on public.ledger_profiles;
drop policy if exists ledger_profiles_update_self on public.ledger_profiles;

create policy ledger_profiles_select_authenticated
on public.ledger_profiles
for select
to authenticated
using (true);

create policy ledger_profiles_insert_self
on public.ledger_profiles
for insert
to authenticated
with check (id = auth.uid());

create policy ledger_profiles_update_self
on public.ledger_profiles
for update
to authenticated
using (id = auth.uid())
with check (id = auth.uid());

-- =========================================================
-- Movimientos
-- =========================================================
create table if not exists public.ledger_transactions (
  id text primary key,
  tx_date date not null,
  name text not null,
  amount numeric(12,2) not null check (amount > 0),
  type text not null check (type in ('income', 'expense')),
  payment text not null check (payment in ('NEQUI', 'EFECTIVO')),
  created_by text,
  created_at timestamptz not null default now()
);

alter table public.ledger_transactions enable row level security;

drop policy if exists "dev read ledger transactions" on public.ledger_transactions;
drop policy if exists "dev write ledger transactions" on public.ledger_transactions;
drop policy if exists ledger_transactions_select_team on public.ledger_transactions;
drop policy if exists ledger_transactions_insert_team on public.ledger_transactions;
drop policy if exists ledger_transactions_update_team on public.ledger_transactions;
drop policy if exists ledger_transactions_delete_team on public.ledger_transactions;

create policy ledger_transactions_select_team
on public.ledger_transactions
for select
to authenticated
using (true);

create policy ledger_transactions_insert_team
on public.ledger_transactions
for insert
to authenticated
with check (true);

create policy ledger_transactions_update_team
on public.ledger_transactions
for update
to authenticated
using (true)
with check (true);

create policy ledger_transactions_delete_team
on public.ledger_transactions
for delete
to authenticated
using (true);

-- =========================================================
-- Faltantes
-- =========================================================
create table if not exists public.ledger_missing_items (
  id text primary key,
  name text not null,
  qty integer not null check (qty > 0),
  done boolean not null default false,
  created_by text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.ledger_missing_items enable row level security;

drop policy if exists "dev read ledger missing items" on public.ledger_missing_items;
drop policy if exists "dev write ledger missing items" on public.ledger_missing_items;
drop policy if exists ledger_missing_select_team on public.ledger_missing_items;
drop policy if exists ledger_missing_insert_team on public.ledger_missing_items;
drop policy if exists ledger_missing_update_team on public.ledger_missing_items;
drop policy if exists ledger_missing_delete_team on public.ledger_missing_items;

create policy ledger_missing_select_team
on public.ledger_missing_items
for select
to authenticated
using (true);

create policy ledger_missing_insert_team
on public.ledger_missing_items
for insert
to authenticated
with check (true);

create policy ledger_missing_update_team
on public.ledger_missing_items
for update
to authenticated
using (true)
with check (true);

create policy ledger_missing_delete_team
on public.ledger_missing_items
for delete
to authenticated
using (true);

-- =========================================================
-- Chat
-- =========================================================
create table if not exists public.ledger_chat_messages (
  id text primary key,
  kind text not null default 'message',
  user_id text,
  username text,
  text text not null,
  status text not null default 'sent',
  reply_to_id text,
  reactions jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.ledger_chat_messages enable row level security;

drop policy if exists "dev read ledger chat messages" on public.ledger_chat_messages;
drop policy if exists "dev write ledger chat messages" on public.ledger_chat_messages;
drop policy if exists ledger_chat_select_team on public.ledger_chat_messages;
drop policy if exists ledger_chat_insert_team on public.ledger_chat_messages;
drop policy if exists ledger_chat_update_team on public.ledger_chat_messages;
drop policy if exists ledger_chat_delete_team on public.ledger_chat_messages;

create policy ledger_chat_select_team
on public.ledger_chat_messages
for select
to authenticated
using (true);

create policy ledger_chat_insert_team
on public.ledger_chat_messages
for insert
to authenticated
with check (true);

create policy ledger_chat_update_team
on public.ledger_chat_messages
for update
to authenticated
using (true)
with check (true);

create policy ledger_chat_delete_team
on public.ledger_chat_messages
for delete
to authenticated
using (true);

-- =========================================================
-- Realtime para cambios de base de datos
-- =========================================================
do $$
begin
  alter publication supabase_realtime add table public.ledger_profiles;
exception when duplicate_object then
  null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.ledger_transactions;
exception when duplicate_object then
  null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.ledger_missing_items;
exception when duplicate_object then
  null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.ledger_chat_messages;
exception when duplicate_object then
  null;
end $$;
