-- Handles identify people when inviting them. Display names may be shared.
alter table public.profiles
  add column handle text;

alter table public.profiles
  add constraint profiles_handle_format
  check (handle is null or handle ~ '^[a-z0-9_]{3,20}$');

drop index if exists public.profiles_display_name_unique;
create unique index profiles_handle_unique
  on public.profiles (lower(handle))
  where handle is not null;

-- Existing accounts can finish claiming a handle before creating a group or
-- accepting an invitation. The invite trigger below enforces this as well.
drop policy if exists "Users can create groups" on public.groups;
create policy "Users with handles can create groups"
  on public.groups for insert to authenticated
  with check (
    created_by = (select auth.uid())
    and exists (
      select 1
      from public.profiles p
      where p.user_id = (select auth.uid())
        and p.handle is not null
    )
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
    if not public.is_group_owner(new.group_id) then
      raise exception 'Only a group owner can revoke this invitation';
    end if;
    new.responded_at := now();
  else
    raise exception 'Invalid invitation status change';
  end if;
  return new;
end;
$$;

-- Messages point to profiles rather than memberships so removing a member
-- never deletes their history. Snapshots preserve the name shown in chat.
create table public.group_messages (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups (id) on delete cascade,
  sender_id uuid references public.profiles (user_id) on delete set null,
  sender_display_name text not null,
  sender_handle text not null,
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index group_messages_group_created_idx
  on public.group_messages (group_id, created_at desc);

create table public.group_muted_members (
  group_id uuid not null,
  muter_id uuid not null,
  muted_user_id uuid not null,
  muted_at timestamptz not null default now(),
  primary key (group_id, muter_id, muted_user_id),
  constraint group_muted_members_not_self check (muter_id <> muted_user_id),
  constraint group_muted_members_muter_fkey
    foreign key (group_id, muter_id)
    references public.group_members (group_id, user_id) on delete cascade,
  constraint group_muted_members_muted_fkey
    foreign key (group_id, muted_user_id)
    references public.group_members (group_id, user_id) on delete cascade
);

create index group_muted_members_muter_idx
  on public.group_muted_members (muter_id, group_id);

alter table public.group_messages enable row level security;
alter table public.group_muted_members enable row level security;

create or replace function public.can_view_group_message(
  target_group_id uuid,
  target_created_at timestamptz
)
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
      and target_created_at >= gm.joined_at
  );
$$;

revoke all on function public.can_view_group_message(uuid, timestamptz) from public;
revoke all on function public.can_view_group_message(uuid, timestamptz) from anon;
grant execute on function public.can_view_group_message(uuid, timestamptz) to authenticated;

create policy "Members can see messages from after they joined"
  on public.group_messages for select to authenticated
  using (
    public.can_view_group_message(group_id, created_at)
    and not exists (
      select 1
      from public.group_muted_members mm
      where mm.group_id = group_messages.group_id
        and mm.muter_id = (select auth.uid())
        and mm.muted_user_id = group_messages.sender_id
        and group_messages.created_at >= mm.muted_at
    )
  );
create policy "Members can send messages as themselves"
  on public.group_messages for insert to authenticated
  with check (
    sender_id = (select auth.uid())
    and public.is_group_member(group_id)
    and exists (
      select 1 from public.profiles p
      where p.user_id = (select auth.uid())
        and p.handle is not null
        and p.handle = sender_handle
        and coalesce(p.display_name, 'Movie Night member') = sender_display_name
    )
  );

create policy "Users can see their own group mutes"
  on public.group_muted_members for select to authenticated
  using (muter_id = (select auth.uid()) and public.is_group_member(group_id));
create policy "Users can mute other current group members"
  on public.group_muted_members for insert to authenticated
  with check (
    muter_id = (select auth.uid())
    and muted_user_id <> (select auth.uid())
    and public.is_group_member(group_id)
  );
create policy "Users can unmute members themselves"
  on public.group_muted_members for delete to authenticated
  using (muter_id = (select auth.uid()) and public.is_group_member(group_id));

grant select on table public.group_messages to authenticated;
revoke insert on table public.group_messages from authenticated;
grant insert (group_id, sender_id, sender_display_name, sender_handle, body)
  on table public.group_messages to authenticated;
grant select, delete on table public.group_muted_members to authenticated;
revoke insert on table public.group_muted_members from authenticated;
grant insert (group_id, muter_id, muted_user_id)
  on table public.group_muted_members to authenticated;

-- Keep the historical chat rows when someone is kicked; deleting their
-- membership only cascades their personal mute settings.
do $$
begin
  if exists (select 1 from pg_catalog.pg_publication where pubname = 'supabase_realtime')
    and not exists (
      select 1
      from pg_catalog.pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'group_messages'
    ) then
    alter publication supabase_realtime add table public.group_messages;
  end if;
end;
$$;
