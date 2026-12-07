-- Add optional in-person location details and a group-scoped RSVP list.
alter table public.movie_nights
  add column is_virtual boolean not null default false,
  add column location_name text,
  add column location_address text,
  add constraint movie_nights_id_group_id_key unique (id, group_id),
  add constraint movie_nights_location_name_length
    check (location_name is null or char_length(btrim(location_name)) between 1 and 120),
  add constraint movie_nights_location_address_length
    check (location_address is null or char_length(btrim(location_address)) between 1 and 300),
  add constraint virtual_movie_nights_have_no_physical_location
    check (not is_virtual or (location_name is null and location_address is null));

-- Preserve column-level update permissions while allowing Admins and Leaders
-- to save the new meeting details under the existing movie-night RLS policy.
grant update (is_virtual, location_name, location_address)
  on public.movie_nights to authenticated;

create or replace function public.guard_movie_night_location_changes()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    if (new.is_virtual or new.location_name is not null or new.location_address is not null)
      and not public.can_manage_group(new.group_id)
    then
      raise exception 'Only a group Admin or Leader can set movie-night location details';
    end if;
  elsif (
    old.is_virtual is distinct from new.is_virtual
    or old.location_name is distinct from new.location_name
    or old.location_address is distinct from new.location_address
  ) and not public.can_manage_group(new.group_id) then
    raise exception 'Only a group Admin or Leader can update movie-night location details';
  end if;
  return new;
end;
$$;

create trigger movie_nights_guard_location_changes
before insert or update
on public.movie_nights
for each row execute function public.guard_movie_night_location_changes();

create table public.movie_night_rsvps (
  movie_night_id uuid not null,
  group_id uuid not null,
  user_id uuid not null references public.profiles (user_id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (movie_night_id, user_id),
  constraint movie_night_rsvps_night_group_fkey
    foreign key (movie_night_id, group_id)
    references public.movie_nights (id, group_id) on delete cascade,
  constraint movie_night_rsvps_member_fkey
    foreign key (group_id, user_id)
    references public.group_members (group_id, user_id) on delete cascade
);

create index movie_night_rsvps_group_night_idx
  on public.movie_night_rsvps (group_id, movie_night_id);

alter table public.movie_night_rsvps enable row level security;
revoke all on public.movie_night_rsvps from public, anon;
grant select, insert, delete on public.movie_night_rsvps to authenticated;

create or replace function public.can_rsvp_movie_night(target_movie_night_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.movie_nights mn
    where mn.id = target_movie_night_id
      and public.can_view_movie_night(mn.id)
      and mn.status = 'planning'
      and (mn.scheduled_for is null or mn.scheduled_for > (select pg_catalog.now()))
  );
$$;

revoke all on function public.can_rsvp_movie_night(uuid) from public;
revoke all on function public.can_rsvp_movie_night(uuid) from anon;
grant execute on function public.can_rsvp_movie_night(uuid) to authenticated;

create policy "Members can view movie-night RSVPs"
  on public.movie_night_rsvps for select to authenticated
  using (public.can_view_movie_night(movie_night_id));

create policy "Members can RSVP themselves to upcoming movie nights"
  on public.movie_night_rsvps for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and public.can_rsvp_movie_night(movie_night_id)
  );

create policy "Members can remove their own movie-night RSVP"
  on public.movie_night_rsvps for delete to authenticated
  using (
    user_id = (select auth.uid())
    and public.can_view_movie_night(movie_night_id)
  );
