-- Lets an authenticated user permanently delete their own account.
-- SECURITY DEFINER runs as the function owner, which may DELETE from
-- auth.users; ON DELETE CASCADE then removes the user's rows. auth.uid()
-- guarantees a user can only ever delete themselves.
CREATE OR REPLACE FUNCTION public.delete_user()
  RETURNS void
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path = public
AS $$
BEGIN
  DELETE FROM auth.users WHERE id = auth.uid();
END;
$$;

REVOKE ALL ON FUNCTION public.delete_user() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.delete_user() TO authenticated;
