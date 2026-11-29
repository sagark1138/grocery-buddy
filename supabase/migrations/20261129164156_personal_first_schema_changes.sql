-- Personal-first schema expansion from exiting-project-migrations.
-- Apply after all migrations in exiting-project-migrations. The legacy grocery
-- tables are dropped only after an explicit empty-table guard succeeds.

begin;

-- Workspace preferences belong to the personal workspace in the canonical model.
alter table public.workspaces
  add column owner_user_id uuid references auth.users(id) on delete set null,
  add column preferred_currency char(3) not null default 'INR'
    check (preferred_currency ~ '^[A-Z]{3}$'),
  add column timezone text not null default 'Asia/Kolkata',
  add column unit_system text not null default 'metric'
    check (unit_system in ('metric', 'imperial'));

update public.workspaces
set owner_user_id = created_by
where owner_user_id is null;

-- Mutable sync rows gain version/tombstone metadata. Existing archive semantics
-- are retained; archived_at is not silently converted into a deletion tombstone.
alter table public.profiles add column version integer not null default 1;
alter table public.workspaces add column version integer not null default 1;
alter table public.categories add column version integer not null default 1, add column deleted_at timestamptz;
alter table public.aisles add column version integer not null default 1, add column deleted_at timestamptz;
alter table public.master_items add column version integer not null default 1, add column deleted_at timestamptz;
alter table public.stores add column version integer not null default 1, add column deleted_at timestamptz;
alter table public.shopping_plans add column version integer not null default 1, add column deleted_at timestamptz;
alter table public.shopping_plan_items add column version integer not null default 1, add column deleted_at timestamptz;
alter table public.shopping_sessions add column version integer not null default 1, add column deleted_at timestamptz;

create index workspaces_owner_user_idx on public.workspaces(owner_user_id);

-- Shared unit vocabulary. Built-in rows have no workspace owner; custom units
-- are workspace-scoped and cannot be edited as built-ins by RLS.
create table public.units (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid references public.workspaces(id) on delete cascade,
  code text not null check (length(trim(code)) > 0),
  name text not null check (length(trim(name)) > 0),
  dimension text not null check (length(trim(dimension)) > 0),
  is_builtin boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  version integer not null default 1,
  deleted_at timestamptz,
  check ((is_builtin and workspace_id is null) or (not is_builtin and workspace_id is not null)),
  unique (workspace_id, code),
  unique (workspace_id, id)
);

-- Canonical products replace the overloaded master_items/plan-only-item model.
create table public.products (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null check (length(trim(name)) > 0),
  description text,
  default_quantity numeric(18,3) not null default 1 check (default_quantity > 0),
  default_unit_id uuid not null,
  canonical_unit_id uuid not null,
  is_master_listed boolean not null default false,
  category_id uuid,
  aisle text,
  estimated_weight_g numeric(18,3) check (estimated_weight_g is null or estimated_weight_g > 0),
  preferred_brand text,
  notes text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  version integer not null default 1,
  deleted_at timestamptz,
  unique (workspace_id, id),
  foreign key (default_unit_id) references public.units(id),
  foreign key (canonical_unit_id) references public.units(id),
  foreign key (workspace_id, category_id) references public.categories(workspace_id, id) on delete set null (category_id)
);

create table public.product_unit_conversions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  product_id uuid not null,
  unit_id uuid not null,
  factor numeric(18,10) not null check (factor > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  version integer not null default 1,
  deleted_at timestamptz,
  unique (product_id, unit_id),
  foreign key (workspace_id, product_id) references public.products(workspace_id, id) on delete cascade,
  foreign key (unit_id) references public.units(id) on delete cascade
);

create table public.plans (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null check (length(trim(name)) > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  version integer not null default 1,
  deleted_at timestamptz,
  unique (workspace_id, id)
);

create table public.plan_lines (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  plan_id uuid not null,
  product_id uuid not null,
  quantity numeric(18,3) not null check (quantity > 0),
  unit_id uuid not null,
  package_count numeric(18,3) check (package_count is null or package_count > 0),
  contents_per_package numeric(18,3) check (contents_per_package is null or contents_per_package > 0),
  expected_price_minor bigint,
  expected_price_currency char(3),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  version integer not null default 1,
  deleted_at timestamptz,
  unique (workspace_id, id),
  check ((package_count is null) = (contents_per_package is null)),
  check ((expected_price_minor is null) = (expected_price_currency is null)),
  check (expected_price_currency is null or expected_price_currency ~ '^[A-Z]{3}$'),
  foreign key (workspace_id, plan_id) references public.plans(workspace_id, id) on delete cascade,
  foreign key (workspace_id, product_id) references public.products(workspace_id, id) on delete restrict,
  foreign key (unit_id) references public.units(id) on delete restrict
);

create table public.occasions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  plan_id uuid,
  status text not null default 'active' check (status in ('active', 'closed')),
  started_at timestamptz not null default now(),
  closed_at timestamptz,
  workspace_timezone text not null,
  start_local_date date not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  version integer not null default 1,
  deleted_at timestamptz,
  unique (workspace_id, id),
  check ((status = 'active' and closed_at is null) or (status = 'closed' and closed_at is not null)),
  foreign key (workspace_id, plan_id) references public.plans(workspace_id, id) on delete set null (plan_id)
);
create unique index occasions_one_active_per_workspace_idx on public.occasions(workspace_id) where status = 'active' and deleted_at is null;

create table public.occasion_lines (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  occasion_id uuid not null,
  source_plan_line_id uuid,
  product_id uuid not null,
  target_quantity numeric(18,3) not null check (target_quantity > 0),
  unit_id uuid not null,
  removed boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  version integer not null default 1,
  deleted_at timestamptz,
  unique (workspace_id, id),
  foreign key (workspace_id, occasion_id) references public.occasions(workspace_id, id) on delete cascade,
  foreign key (workspace_id, source_plan_line_id) references public.plan_lines(workspace_id, id) on delete set null (source_plan_line_id),
  foreign key (workspace_id, product_id) references public.products(workspace_id, id) on delete restrict,
  foreign key (unit_id) references public.units(id) on delete restrict
);

-- Stores retain the existing table and IDs; purchases reference stores within
-- the same workspace through a composite key.
create unique index stores_workspace_id_id_idx on public.stores(workspace_id, id);

create table public.purchases (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  occasion_id uuid not null,
  store_id uuid,
  purchased_at timestamptz not null default now(),
  purchase_local_date date not null,
  entered_by uuid references auth.users(id) on delete set null,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  final_total_minor bigint not null,
  rate_target_currency char(3),
  conversion_rate numeric(18,10),
  rate_provider text,
  rate_date date,
  operation_id uuid not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_id, id),
  check ((rate_target_currency is null and conversion_rate is null and rate_provider is null and rate_date is null) or
         (rate_target_currency is not null and conversion_rate > 0 and rate_provider is not null and rate_date is not null)),
  foreign key (workspace_id, occasion_id) references public.occasions(workspace_id, id) on delete restrict,
  foreign key (workspace_id, store_id) references public.stores(workspace_id, id) on delete set null (store_id)
);

create table public.purchase_lines (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  purchase_id uuid not null,
  occasion_line_id uuid,
  product_id uuid not null,
  purchased_name text not null check (length(trim(purchased_name)) > 0),
  quantity numeric(18,3) check (quantity is null or quantity > 0),
  unit_id uuid,
  unit_price_minor bigint,
  item_tax_minor bigint not null default 0,
  item_discount_minor bigint not null default 0,
  final_paid_minor bigint not null,
  created_at timestamptz not null default now(),
  unique (workspace_id, id),
  foreign key (workspace_id, purchase_id) references public.purchases(workspace_id, id) on delete restrict,
  foreign key (workspace_id, occasion_line_id) references public.occasion_lines(workspace_id, id) on delete set null (occasion_line_id),
  foreign key (workspace_id, product_id) references public.products(workspace_id, id) on delete restrict,
  foreign key (workspace_id, unit_id) references public.units(workspace_id, id) on delete restrict
);

create table public.purchase_adjustments (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  occasion_id uuid not null,
  purchase_id uuid,
  kind text not null check (kind in ('receipt_tax', 'receipt_discount', 'refund')),
  amount_minor bigint not null,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  effective_local_date date not null,
  rate_target_currency char(3),
  conversion_rate numeric(18,10),
  rate_provider text,
  rate_date date,
  operation_id uuid not null unique,
  created_at timestamptz not null default now(),
  check ((rate_target_currency is null and conversion_rate is null and rate_provider is null and rate_date is null) or
         (rate_target_currency is not null and conversion_rate > 0 and rate_provider is not null and rate_date is not null)),
  check ((kind = 'receipt_tax' and amount_minor > 0) or (kind in ('receipt_discount', 'refund') and amount_minor < 0)),
  foreign key (workspace_id, occasion_id) references public.occasions(workspace_id, id) on delete restrict,
  foreign key (workspace_id, purchase_id) references public.purchases(workspace_id, id) on delete set null (purchase_id)
);

create table public.audit_events (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  entity_type text not null,
  entity_id uuid not null,
  event_type text not null,
  prior_values jsonb,
  new_values jsonb,
  actor_user_id uuid references auth.users(id) on delete set null,
  actor_display_name text,
  operation_id uuid not null unique,
  created_at timestamptz not null default now()
);

create table public.success_measure_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  installation_id uuid not null,
  event_name text not null check (event_name in ('session_completed', 'plan_prepared', 'purchase_data_approved', 'report_viewed')),
  properties jsonb not null default '{}'::jsonb,
  occurred_at timestamptz not null default now(),
  expires_at timestamptz not null,
  consent_policy_version text not null,
  check (expires_at = occurred_at + interval '90 days')
);

do $$
declare t text;
begin
  foreach t in array array[
    'units', 'products', 'product_unit_conversions', 'plans', 'plan_lines',
    'occasions', 'occasion_lines'
  ] loop
    execute format(
      'create trigger %I before update on public.%I for each row execute function public.set_updated_at()',
      t || '_set_updated_at', t
    );
  end loop;
end $$;

-- Workspace ownership remains future-proof: access is membership-based, and
-- writes are restricted to owner/editor roles as in the existing migrations.
do $$
declare t text;
begin
  foreach t in array array[
    'products', 'product_unit_conversions', 'plans', 'plan_lines',
    'occasions', 'occasion_lines', 'purchases', 'purchase_lines',
    'purchase_adjustments', 'audit_events'
  ] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy %I on public.%I for select to authenticated using (public.is_workspace_member(workspace_id))', t || '_select_member', t);
    execute format('create policy %I on public.%I for insert to authenticated with check (public.has_workspace_role(workspace_id, array[''owner'', ''editor'']::public.workspace_role[]))', t || '_insert_editor', t);
    execute format('create policy %I on public.%I for update to authenticated using (public.has_workspace_role(workspace_id, array[''owner'', ''editor'']::public.workspace_role[])) with check (public.has_workspace_role(workspace_id, array[''owner'', ''editor'']::public.workspace_role[]))', t || '_update_editor', t);
    execute format('create policy %I on public.%I for delete to authenticated using (public.has_workspace_role(workspace_id, array[''owner'', ''editor'']::public.workspace_role[]))', t || '_delete_editor', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

-- Built-in units are readable by signed-in users; custom units are workspace scoped.
alter table public.units enable row level security;
create policy units_select_builtin_or_member on public.units
  for select to authenticated
  using (is_builtin or public.is_workspace_member(workspace_id));
create policy units_insert_custom on public.units
  for insert to authenticated
  with check (not is_builtin and public.has_workspace_role(workspace_id, array['owner', 'editor']::public.workspace_role[]));
create policy units_update_custom on public.units
  for update to authenticated
  using (not is_builtin and public.has_workspace_role(workspace_id, array['owner', 'editor']::public.workspace_role[]))
  with check (not is_builtin and public.has_workspace_role(workspace_id, array['owner', 'editor']::public.workspace_role[]));
create policy units_delete_custom on public.units
  for delete to authenticated
  using (not is_builtin and public.has_workspace_role(workspace_id, array['owner', 'editor']::public.workspace_role[]));
grant select, insert, update, delete on public.units to authenticated;

alter table public.success_measure_events enable row level security;
create policy success_measure_events_select_own on public.success_measure_events
  for select to authenticated using (user_id = (select auth.uid()));
create policy success_measure_events_insert_own on public.success_measure_events
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy success_measure_events_delete_own on public.success_measure_events
  for delete to authenticated using (user_id = (select auth.uid()));
grant select, insert, delete on public.success_measure_events to authenticated;

create index products_workspace_name_idx on public.products(workspace_id, name);
create index plans_workspace_updated_idx on public.plans(workspace_id, updated_at desc);
create index plan_lines_plan_order_idx on public.plan_lines(workspace_id, plan_id, sort_order);
create index occasions_workspace_started_idx on public.occasions(workspace_id, started_at desc);
create index purchases_workspace_date_idx on public.purchases(workspace_id, purchase_local_date, id);
create index purchases_workspace_store_date_idx on public.purchases(workspace_id, store_id, purchase_local_date, id);
create index adjustments_workspace_date_idx on public.purchase_adjustments(workspace_id, effective_local_date, id);
create index success_measure_events_expiry_idx on public.success_measure_events(expires_at);

-- The legacy plan/session/item model is replaced by plans/occasions/purchases.
-- Abort rather than discard data if the known-empty assumption is no longer true.
do $$
begin
  if exists (select 1 from public.master_items limit 1)
     or exists (select 1 from public.shopping_plans limit 1)
     or exists (select 1 from public.shopping_plan_items limit 1)
     or exists (select 1 from public.shopping_sessions limit 1)
     or exists (select 1 from public.purchase_items limit 1) then
    raise exception 'Legacy grocery tables contain data; migrate those rows before applying this migration';
  end if;
end $$;

drop table public.purchase_items;
drop table public.shopping_sessions;
drop table public.shopping_plan_items;
drop table public.shopping_plans;
drop table public.master_items;

commit;
