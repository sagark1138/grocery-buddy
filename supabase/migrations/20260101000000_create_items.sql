-- Generic offline-first entity. Copy this file as a starting point for new tables.
CREATE TABLE IF NOT EXISTS public.items (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title       TEXT        NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted     BOOLEAN     NOT NULL DEFAULT false
);

CREATE INDEX IF NOT EXISTS items_user_id_idx    ON public.items (user_id);
CREATE INDEX IF NOT EXISTS items_updated_at_idx ON public.items (user_id, updated_at);
CREATE INDEX IF NOT EXISTS items_deleted_idx    ON public.items (user_id, deleted);

-- Server-authoritative timestamps for last-write-wins sync.
-- Legend-State's syncedSupabase sends created_at = NULL / updated_at = NULL for
-- new rows so it can tell creates from updates. A BEFORE INSERT trigger runs
-- before the NOT NULL check, so it must also fill those values in.
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
  RETURNS TRIGGER AS $$
BEGIN
  IF (TG_OP = 'INSERT') THEN
    NEW.created_at := now();
    NEW.updated_at := now();
  ELSIF (TG_OP = 'UPDATE') THEN
    NEW.created_at := OLD.created_at;
    NEW.updated_at := now();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER items_updated_at
  BEFORE INSERT OR UPDATE ON public.items
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

ALTER TABLE public.items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can CRUD their own items"
  ON public.items
  FOR ALL
  USING  (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

ALTER PUBLICATION supabase_realtime ADD TABLE public.items;
