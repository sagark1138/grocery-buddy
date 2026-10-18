
create type public.shopping_plan_status as enum (
  'draft', 'active', 'completed', 'archived'
);

create type public.plan_item_status as enum (
  'needed', 'purchased', 'skipped'
);

-- 1. Shopping plans
create table public.shopping_plans (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null check (length(trim(name)) > 0),
  status public.shopping_plan_status not null default 'draft',
  planned_for date,
  budget_amount numeric(12,2)
    check (budget_amount is null or budget_amount >= 0),
  currency_code text not null default 'INR'
    check (currency_code ~ '^[A-Z]{3}$'),
  notes text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz,
  archived_at timestamptz,
  unique (workspace_id, id)
);

create trigger shopping_plans_set_updated_at
before update on public.shopping_plans
for each row execute function public.set_updated_at();

-- 2. Items in a plan
create table public.shopping_plan_items (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  plan_id uuid not null,
  master_item_id uuid,
  name_snapshot text not null
    check (length(trim(name_snapshot)) > 0),
  category_id uuid,
  aisle_id uuid,

  planned_quantity numeric(12,3) not null default 1
    check (planned_quantity > 0),
  planned_unit text not null default 'item'
    check (length(trim(planned_unit)) > 0),

  -- Optional estimate; NULL means unknown, not zero.
  estimated_unit_price numeric(12,2)
    check (estimated_unit_price is null or estimated_unit_price >= 0),
  estimated_line_total numeric(12,2)
    check (estimated_line_total is null or estimated_line_total >= 0),

  status public.plan_item_status not null default 'needed',

  actual_quantity numeric(12,3)
    check (actual_quantity is null or actual_quantity > 0),
  actual_unit_price numeric(12,2)
    check (actual_unit_price is null or actual_unit_price >= 0),

  notes text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  purchased_at timestamptz,
  archived_at timestamptz,
  unique (workspace_id, id),

  constraint plan_items_plan_fk
    foreign key (workspace_id, plan_id)
    references public.shopping_plans(workspace_id, id)
    on delete cascade,

  constraint plan_items_master_item_fk
    foreign key (workspace_id, master_item_id)
    references public.master_items(workspace_id, id)
    on delete set null (master_item_id),

  constraint plan_items_category_fk
    foreign key (workspace_id, category_id)
    references public.categories(workspace_id, id)
    on delete set null (category_id),

  constraint plan_items_aisle_fk
    foreign key (workspace_id, aisle_id)
    references public.aisles(workspace_id, id)
    on delete set null (aisle_id)
);

create trigger shopping_plan_items_set_updated_at
before update on public.shopping_plan_items
for each row execute function public.set_updated_at();

create index shopping_plans_workspace_status_idx
  on public.shopping_plans(workspace_id, status, updated_at desc);

create index shopping_plans_created_by_idx
  on public.shopping_plans(created_by);

create index plan_items_plan_order_idx
  on public.shopping_plan_items(workspace_id, plan_id, sort_order);

create index plan_items_master_item_idx
  on public.shopping_plan_items(workspace_id, master_item_id);

create index plan_items_status_idx
  on public.shopping_plan_items(workspace_id, plan_id, status);
