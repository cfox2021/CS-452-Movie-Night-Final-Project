-- Only the group Leader can remove an Admin role. The affected member remains
-- in the group and returns to the regular Member role.
create or replace function public.demote_group_admin_to_member(
  target_group_id uuid,
  target_user_id uuid
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is null
    or target_user_id = (select auth.uid())
    or not public.is_group_leader(target_group_id)
  then
    return false;
  end if;

  update public.group_members
  set role = 'member'
  where group_id = target_group_id
    and user_id = target_user_id
    and role = 'admin';

  return found;
end;
$$;

revoke all on function public.demote_group_admin_to_member(uuid, uuid) from public;
revoke all on function public.demote_group_admin_to_member(uuid, uuid) from anon;
grant execute on function public.demote_group_admin_to_member(uuid, uuid) to authenticated;
