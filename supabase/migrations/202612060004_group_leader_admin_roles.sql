-- Replace the original owner/member pair with the group leadership roles.
alter table public.group_members
  drop constraint group_members_role_check;

update public.group_members
set role = 'leader'
where role = 'owner';

alter table public.group_members
  add constraint group_members_role_check
  check (role in ('leader', 'admin', 'member'));

create unique index group_members_one_leader_per_group
  on public.group_members (group_id)
  where role = 'leader';

create or replace function public.add_group_owner_membership()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.group_members (group_id, user_id, role)
  values (new.id, new.created_by, 'leader');
  return new;
end;
$$;

create or replace function public.is_group_leader(target_group_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.group_members gm
    where gm.group_id = target_group_id
      and gm.user_id = (select auth.uid())
      and gm.role = 'leader'
  );
$$;

create or replace function public.can_manage_group(target_group_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.group_members gm
    where gm.group_id = target_group_id
      and gm.user_id = (select auth.uid())
      and gm.role in ('leader', 'admin')
  );
$$;

revoke all on function public.is_group_leader(uuid) from public;
revoke all on function public.is_group_leader(uuid) from anon;
grant execute on function public.is_group_leader(uuid) to authenticated;
revoke all on function public.can_manage_group(uuid) from public;
revoke all on function public.can_manage_group(uuid) from anon;
grant execute on function public.can_manage_group(uuid) to authenticated;

drop policy if exists "Owners can update their groups" on public.groups;
create policy "Leaders can update their groups"
  on public.groups for update to authenticated
  using (public.is_group_leader(id))
  with check (public.is_group_leader(id));

drop policy if exists "Owners can delete their groups" on public.groups;
create policy "Leaders can delete their groups"
  on public.groups for delete to authenticated
  using (public.is_group_leader(id));

drop policy if exists "Members can leave groups and owners can remove members" on public.group_members;
create policy "Members can leave and admins can remove non-leaders"
  on public.group_members for delete to authenticated
  using (
    (user_id = (select auth.uid()) and role <> 'leader')
    or (
      user_id <> (select auth.uid())
      and role <> 'leader'
      and public.can_manage_group(group_id)
    )
  );

drop policy if exists "Invitees can respond and owners can revoke" on public.group_invites;
create policy "Invitees can respond and admins can revoke"
  on public.group_invites for update to authenticated
  using (
    (invited_user_id = (select auth.uid()) and status = 'pending')
    or (public.can_manage_group(group_id) and status = 'pending')
  )
  with check (
    (invited_user_id = (select auth.uid()) and status in ('accepted', 'declined'))
    or (public.can_manage_group(group_id) and status = 'revoked')
  );

create or replace function public.accept_group_invite()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if old.status = 'pending' and new.status = 'accepted' then
    if new.invited_user_id <> (select auth.uid()) then
      raise exception 'Only the invited user can accept this invitation';
    end if;
    if not exists (
      select 1 from public.profiles p
      where p.user_id = new.invited_user_id and p.handle is not null
    ) then
      raise exception 'Set a unique handle before joining a group';
    end if;
    new.responded_at := now();
    insert into public.group_members (group_id, user_id, role)
    values (new.group_id, new.invited_user_id, 'member')
    on conflict (group_id, user_id) do nothing;
  elsif old.status = 'pending' and new.status = 'declined' then
    if new.invited_user_id <> (select auth.uid()) then
      raise exception 'Only the invited user can decline this invitation';
    end if;
    new.responded_at := now();
  elsif old.status = 'pending' and new.status = 'revoked' then
    if not public.can_manage_group(new.group_id) then
      raise exception 'Only a group admin can revoke this invitation';
    end if;
    new.responded_at := now();
  else
    raise exception 'Invalid invitation status change';
  end if;
  return new;
end;
$$;

-- Only Leaders and Admins may reschedule, cancel, or delete upcoming nights.
drop policy if exists "Creators and owners can update upcoming movie nights" on public.movie_nights;
drop policy if exists "Members can update movie nights" on public.movie_nights;
create policy "Admins can update upcoming movie nights"
  on public.movie_nights for update to authenticated
  using (
    public.can_view_movie_night(id)
    and status = 'planning'
    and (scheduled_for is null or scheduled_for > (select pg_catalog.now()))
    and public.can_manage_group(group_id)
  )
  with check (
    public.can_view_movie_night(id)
    and status = 'planning'
    and (scheduled_for is null or scheduled_for > (select pg_catalog.now()))
    and public.can_manage_group(group_id)
  );

drop policy if exists "Creators and owners can delete movie nights" on public.movie_nights;
drop policy if exists "Admins can delete upcoming movie nights" on public.movie_nights;
create policy "Admins can delete upcoming movie nights"
  on public.movie_nights for delete to authenticated
  using (
    public.can_view_movie_night(id)
    and status = 'planning'
    and (scheduled_for is null or scheduled_for > (select pg_catalog.now()))
    and public.can_manage_group(group_id)
  );

create or replace function public.cancel_movie_night(target_movie_night_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is null then
    return false;
  end if;

  update public.movie_nights mn
  set status = 'cancelled'
  where mn.id = target_movie_night_id
    and mn.status = 'planning'
    and (mn.scheduled_for is null or mn.scheduled_for > (select pg_catalog.now()))
    and public.can_view_movie_night(mn.id)
    and public.can_manage_group(mn.group_id);

  return found;
end;
$$;

revoke all on function public.cancel_movie_night(uuid) from public;
revoke all on function public.cancel_movie_night(uuid) from anon;
grant execute on function public.cancel_movie_night(uuid) to authenticated;

create or replace function public.promote_group_member_to_admin(
  target_group_id uuid,
  target_user_id uuid
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is null or target_user_id = (select auth.uid()) then
    return false;
  end if;

  update public.group_members gm
  set role = 'admin'
  where gm.group_id = target_group_id
    and gm.user_id = target_user_id
    and gm.role = 'member'
    and public.can_manage_group(gm.group_id);

  return found;
end;
$$;

revoke all on function public.promote_group_member_to_admin(uuid, uuid) from public;
revoke all on function public.promote_group_member_to_admin(uuid, uuid) from anon;
grant execute on function public.promote_group_member_to_admin(uuid, uuid) to authenticated;

create or replace function public.transfer_group_leadership(
  target_group_id uuid,
  target_user_id uuid
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_role text;
  target_role text;
begin
  if (select auth.uid()) is null or target_user_id = (select auth.uid()) then
    return false;
  end if;

  select gm.role into actor_role
  from public.group_members gm
  where gm.group_id = target_group_id
    and gm.user_id = (select auth.uid())
  for update;

  if actor_role is distinct from 'leader' then
    return false;
  end if;

  select gm.role into target_role
  from public.group_members gm
  where gm.group_id = target_group_id
    and gm.user_id = target_user_id
  for update;

  if target_role is null or target_role not in ('member', 'admin') then
    return false;
  end if;

  update public.group_members
  set role = 'admin'
  where group_id = target_group_id
    and user_id = (select auth.uid());

  update public.group_members
  set role = 'leader'
  where group_id = target_group_id
    and user_id = target_user_id;

  return found;
end;
$$;

revoke all on function public.transfer_group_leadership(uuid, uuid) from public;
revoke all on function public.transfer_group_leadership(uuid, uuid) from anon;
grant execute on function public.transfer_group_leadership(uuid, uuid) to authenticated;

create or replace function public.remove_group_member(
  target_group_id uuid,
  target_user_id uuid
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is null or target_user_id = (select auth.uid()) then
    return false;
  end if;

  delete from public.group_members gm
  where gm.group_id = target_group_id
    and gm.user_id = target_user_id
    and gm.role <> 'leader'
    and public.can_manage_group(gm.group_id);

  return found;
end;
$$;

revoke all on function public.remove_group_member(uuid, uuid) from public;
revoke all on function public.remove_group_member(uuid, uuid) from anon;
grant execute on function public.remove_group_member(uuid, uuid) to authenticated;

create or replace function public.leave_group(target_group_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is null then
    return false;
  end if;

  delete from public.group_members gm
  where gm.group_id = target_group_id
    and gm.user_id = (select auth.uid())
    and gm.role <> 'leader';

  return found;
end;
$$;

revoke all on function public.leave_group(uuid) from public;
revoke all on function public.leave_group(uuid) from anon;
grant execute on function public.leave_group(uuid) to authenticated;

create or replace function public.delete_group_as_leader(target_group_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select auth.uid()) is null or not public.is_group_leader(target_group_id) then
    return false;
  end if;

  delete from public.groups g where g.id = target_group_id;
  return found;
end;
$$;

revoke all on function public.delete_group_as_leader(uuid) from public;
revoke all on function public.delete_group_as_leader(uuid) from anon;
grant execute on function public.delete_group_as_leader(uuid) to authenticated;

-- Preserve each message's role at send time, even after its sender leaves.
alter table public.group_messages
  add column sender_role text;

update public.group_messages gm
set sender_role = members.role
from public.group_members members
where members.group_id = gm.group_id
  and members.user_id = gm.sender_id;

update public.group_messages
set sender_role = 'member'
where sender_role is null;

alter table public.group_messages
  alter column sender_role set not null;

drop policy if exists "Members can send messages as themselves" on public.group_messages;
create policy "Members can send messages with their current role"
  on public.group_messages for insert to authenticated
  with check (
    sender_id = (select auth.uid())
    and public.is_group_member(group_id)
    and exists (
      select 1 from public.group_members gm
      where gm.group_id = group_messages.group_id
        and gm.user_id = (select auth.uid())
        and gm.role = group_messages.sender_role
    )
    and exists (
      select 1 from public.profiles p
      where p.user_id = (select auth.uid())
        and p.handle is not null
        and p.handle = sender_handle
        and coalesce(p.display_name, 'Movie Night member') = sender_display_name
    )
  );

revoke insert on table public.group_messages from authenticated;
grant insert (group_id, sender_id, sender_display_name, sender_handle, sender_role, body)
  on table public.group_messages to authenticated;
