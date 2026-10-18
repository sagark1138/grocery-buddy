
-- 1. Enable RLS everywhere
alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.categories enable row level security;
alter table public.aisles enable row level security;
alter table public.master_items enable row level security;
alter table public.stores enable row level security;
alter table public.shopping_plans enable row level security;
alter table public.shopping_plan_items enable row level security;
alter table public.shopping_sessions enable row level security;
alter table public.purchase_items enable row level security;

-- 2. Profile policies: users can access only their own profile
create policy profiles_select_own
on public.profiles for select to authenticated
using (id = (select auth.uid()));

create policy profiles_insert_own
on public.profiles for insert to authenticated
with check (id = (select auth.uid()));

create policy profiles_update_own
on public.profiles for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

-- 3. Workspace policies
create policy workspaces_select_member
on public.workspaces for select to authenticated
using (public.is_workspace_member(id));

create policy workspaces_update_owner
on public.workspaces for update to authenticated
using (
  public.has_workspace_role(id, array['owner']::public.workspace_role[])
)
with check (
  public.has_workspace_role(id, array['owner']::public.workspace_role[])
);

-- Workspace creation is via create_personal_workspace().
-- Do not grant arbitrary workspace or membership inserts to clients.

-- 4. Memberships: members can read membership information.
create policy workspace_members_select_member
on public.workspace_members for select to authenticated
using (public.is_workspace_member(workspace_id));

-- 5. Apply consistent policies to workspace-owned application tables.
-- This covers catalog, planning and purchase records.
do $$
declare
  t text;
  workspace_tables text[] := array[
    'categories',
    'aisles',
    'master_items',
    'stores',
    'shopping_plans',
    'shopping_plan_items',
    'shopping_sessions',
    'purchase_items'
  ];
begin
  foreach t in array workspace_tables loop
    execute format(
      'create policy %I on public.%I for select to authenticated using (public.is_workspace_member(workspace_id))',
      t || '_select_member', t
    );

    execute format(
      'create policy %I on public.%I for insert to authenticated with check (public.has_workspace_role(workspace_id, array[''owner'', ''editor'']::public.workspace_role[]))',
      t || '_insert_editor', t
    );

    execute format(
      'create policy %I on public.%I for update to authenticated using (public.has_workspace_role(workspace_id, array[''owner'', ''editor'']::public.workspace_role[])) with check (public.has_workspace_role(workspace_id, array[''owner'', ''editor'']::public.workspace_role[]))',
      t || '_update_editor', t
    );

    execute format(
      'create policy %I on public.%I for delete to authenticated using (public.has_workspace_role(workspace_id, array[''owner'', ''editor'']::public.workspace_role[]))',
      t || '_delete_editor', t
    );
  end loop;
end;
$$;

-- 6. Table privileges: RLS further restricts these grants.
grant select, insert, update on public.profiles to authenticated;
grant select on public.workspaces to authenticated;
grant update on public.workspaces to authenticated;
grant select on public.workspace_members to authenticated;

grant select, insert, update, delete
on public.categories, public.aisles, public.master_items, public.stores,
   public.shopping_plans, public.shopping_plan_items,
   public.shopping_sessions, public.purchase_items
to authenticated;
