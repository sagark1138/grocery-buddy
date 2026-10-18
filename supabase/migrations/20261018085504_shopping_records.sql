
create type public.shopping_session_status as enum (
  'in_progress', 'completed', 'abandoned'
);

-- 1. Shopping sessions
create table public.shopping_sessions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  plan_id uuid not null,
  status public.shopping_session_status not null default 'in_progress',
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  store_id uuid,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_id, id),

  constraint shopping_sessions_plan_fk
    foreign key (workspace_id, plan_id)
    references public.shopping_plans(workspace_id, id)
    on delete cascade,

  constraint shopping_sessions_store_fk
    foreign key (workspace_id, store_id)
    references public.stores(workspace_id, id)
    on delete set null (store_id)
);

create trigger shopping_sessions_set_updated_at
before update on public.shopping_sessions
for each row execute function public.set_updated_at();

-- 2. Actual purchased items
create table public.purchase_items (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  session_id uuid not null,
  plan_item_id uuid,
  master_item_id uuid,

  purchased_name text not null
    check (length(trim(purchased_name)) > 0),
  purchased_quantity numeric(12,3)
    check (purchased_quantity is null or purchased_quantity > 0),
  purchased_unit text,

  actual_unit_price numeric(12,2)
    check (actual_unit_price is null or actual_unit_price >= 0),
  actual_total_amount numeric(12,2)
    check (actual_total_amount is null or actual_total_amount >= 0),
  currency_code text not null default 'INR'
    check (currency_code ~ '^[A-Z]{3}$'),

  purchased_at timestamptz not null default now(),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_id, id),

  constraint purchase_items_session_fk
    foreign key (workspace_id, session_id)
    references public.shopping_sessions(workspace_id, id)
    on delete cascade,

  constraint purchase_items_plan_item_fk
    foreign key (workspace_id, plan_item_id)
    references public.shopping_plan_items(workspace_id, id)
    on delete set null (plan_item_id),

  constraint purchase_items_master_item_fk
    foreign key (workspace_id, master_item_id)
    references public.master_items(workspace_id, id)
    on delete set null (master_item_id)
);

create trigger purchase_items_set_updated_at
before update on public.purchase_items
for each row execute function public.set_updated_at();

create index shopping_sessions_plan_idx
  on public.shopping_sessions(workspace_id, plan_id, started_at desc);

create index shopping_sessions_store_idx
  on public.shopping_sessions(workspace_id, store_id);

create index purchase_items_session_idx
  on public.purchase_items(workspace_id, session_id);

create index purchase_items_master_date_idx
  on public.purchase_items(workspace_id, master_item_id, purchased_at desc);

create index purchase_items_date_idx
  on public.purchase_items(workspace_id, purchased_at desc);
