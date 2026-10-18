
-- 1. Categories
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null check (length(trim(name)) > 0),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  unique (workspace_id, id),
  unique (workspace_id, name)
);

create trigger categories_set_updated_at
before update on public.categories
for each row execute function public.set_updated_at();

-- 2. Aisles
create table public.aisles (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null check (length(trim(name)) > 0),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  unique (workspace_id, id),
  unique (workspace_id, name)
);

create trigger aisles_set_updated_at
before update on public.aisles
for each row execute function public.set_updated_at();

-- 3. Reusable master grocery items
create table public.master_items (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null check (length(trim(name)) > 0),
  description text,
  category_id uuid,
  aisle_id uuid,
  default_quantity numeric(12,3) not null default 1
    check (default_quantity > 0),
  default_unit text not null default 'item'
    check (length(trim(default_unit)) > 0),
  preferred_brand text,
  notes text,
  is_favorite boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  unique (workspace_id, id),

  constraint master_items_category_fk
    foreign key (workspace_id, category_id)
    references public.categories(workspace_id, id)
    on delete set null (category_id),

  constraint master_items_aisle_fk
    foreign key (workspace_id, aisle_id)
    references public.aisles(workspace_id, id)
    on delete set null (aisle_id)
);

create trigger master_items_set_updated_at
before update on public.master_items
for each row execute function public.set_updated_at();

create index categories_workspace_sort_idx
  on public.categories(workspace_id, sort_order);

create index aisles_workspace_sort_idx
  on public.aisles(workspace_id, sort_order);

create index master_items_workspace_name_idx
  on public.master_items(workspace_id, name);

create index master_items_workspace_category_idx
  on public.master_items(workspace_id, category_id);

create index master_items_workspace_aisle_idx
  on public.master_items(workspace_id, aisle_id);

-- 4. Stores: a manually maintained list in V1
create table public.stores (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null check (length(trim(name)) > 0),
  location_label text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  unique (workspace_id, id)
);

create trigger stores_set_updated_at
before update on public.stores
for each row execute function public.set_updated_at();

create index stores_workspace_name_idx
  on public.stores(workspace_id, name);
