-- Let members see a night only if its scheduled event is after they joined.
-- For an unscheduled night, its creation time is the best available proxy.
create or replace function public.can_view_movie_night(target_movie_night_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.movie_nights mn
    join public.group_members gm on gm.group_id = mn.group_id
    where mn.id = target_movie_night_id
      and gm.user_id = (select auth.uid())
      and (
        (mn.scheduled_for is not null and mn.scheduled_for > gm.joined_at)
        or (mn.scheduled_for is null and mn.created_at >= gm.joined_at)
      )
  );
$$;

revoke all on function public.can_view_movie_night(uuid) from public;
revoke all on function public.can_view_movie_night(uuid) from anon;
grant execute on function public.can_view_movie_night(uuid) to authenticated;

-- Apply the same join-time rule to suggestions and votes, including direct
-- table requests that do not come through the movie-night page.
create or replace function public.is_movie_night_member(target_movie_night_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.can_view_movie_night(target_movie_night_id);
$$;

create or replace function public.is_suggestion_member(target_suggestion_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.suggestions s
    where s.id = target_suggestion_id
      and public.can_view_movie_night(s.movie_night_id)
  );
$$;

drop policy if exists "Members can view movie nights" on public.movie_nights;
create policy "Members can view movie nights after joining"
  on public.movie_nights for select to authenticated
  using (public.can_view_movie_night(id));

-- Only the creator or a group owner can edit a night that has not started.
drop policy if exists "Members can update movie nights" on public.movie_nights;
create policy "Creators and owners can update upcoming movie nights"
  on public.movie_nights for update to authenticated
  using (
    public.can_view_movie_night(id)
    and status = 'planning'
    and (scheduled_for is null or scheduled_for > (select pg_catalog.now()))
    and (created_by = (select auth.uid()) or public.is_group_owner(group_id))
    and public.is_group_member(group_id)
  )
  with check (
    public.can_view_movie_night(id)
    and status = 'planning'
    and (scheduled_for is null or scheduled_for > (select pg_catalog.now()))
    and (created_by = (select auth.uid()) or public.is_group_owner(group_id))
    and public.is_group_member(group_id)
  );

revoke update on table public.movie_nights from authenticated;
grant update (title, scheduled_for) on table public.movie_nights to authenticated;

create or replace function public.is_movie_night_open(target_movie_night_id uuid)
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
      and (mn.scheduled_for is null or mn.scheduled_for > (select pg_catalog.now()) - interval '12 hours')
  );
$$;

revoke all on function public.is_movie_night_open(uuid) from public;
revoke all on function public.is_movie_night_open(uuid) from anon;
grant execute on function public.is_movie_night_open(uuid) to authenticated;

create or replace function public.complete_movie_night(target_movie_night_id uuid)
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
  set status = 'completed'
  where mn.id = target_movie_night_id
    and mn.status in ('planning', 'decided')
    and mn.scheduled_for is not null
    and mn.scheduled_for <= (select pg_catalog.now())
    and public.can_view_movie_night(mn.id);

  return found;
end;
$$;

revoke all on function public.complete_movie_night(uuid) from public;
revoke all on function public.complete_movie_night(uuid) from anon;
grant execute on function public.complete_movie_night(uuid) to authenticated;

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
    and (mn.created_by = (select auth.uid()) or public.is_group_owner(mn.group_id))
    and public.is_group_member(mn.group_id);

  return found;
end;
$$;

revoke all on function public.cancel_movie_night(uuid) from public;
revoke all on function public.cancel_movie_night(uuid) from anon;
grant execute on function public.cancel_movie_night(uuid) to authenticated;
