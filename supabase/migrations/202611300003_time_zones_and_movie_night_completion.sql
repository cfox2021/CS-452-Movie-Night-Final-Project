-- Save each user's preferred time zone. A null value uses that browser's local
-- time zone until the user chooses and saves one.
alter table public.profiles
  add column time_zone text
  check (time_zone is null or char_length(time_zone) between 1 and 64);

-- A night accepts suggestions and votes through the first 12 hours after its
-- scheduled start. Unscheduled planning nights stay open until finished.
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
    join public.group_members gm on gm.group_id = mn.group_id
    where mn.id = target_movie_night_id
      and gm.user_id = (select auth.uid())
      and mn.status = 'planning'
      and (mn.scheduled_for is null or mn.scheduled_for > (select pg_catalog.now()) - interval '12 hours')
  );
$$;

revoke all on function public.is_movie_night_open(uuid) from public;
revoke all on function public.is_movie_night_open(uuid) from anon;
grant execute on function public.is_movie_night_open(uuid) to authenticated;

drop policy if exists "Members can suggest movies" on public.suggestions;
create policy "Members can suggest before movie night closes"
  on public.suggestions for insert to authenticated
  with check (
    suggested_by = (select auth.uid())
    and public.is_movie_night_open(movie_night_id)
  );

drop policy if exists "Suggesters can remove before another yes vote" on public.suggestions;
create policy "Suggesters can remove before another yes vote"
  on public.suggestions for delete to authenticated
  using (
    suggested_by = (select auth.uid())
    and public.is_movie_night_open(movie_night_id)
    and not exists (
      select 1
      from public.votes v
      where v.suggestion_id = suggestions.id
        and v.user_id <> (select auth.uid())
        and v.vote_value is true
    )
  );

drop policy if exists "Members can vote on others' suggestions" on public.votes;
create policy "Members can vote on open suggestions"
  on public.votes for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and public.is_suggestion_member(suggestion_id)
    and exists (
      select 1
      from public.suggestions s
      where s.id = votes.suggestion_id
        and s.suggested_by <> (select auth.uid())
        and public.is_movie_night_open(s.movie_night_id)
    )
  );

drop policy if exists "Members can change votes on others' suggestions" on public.votes;
create policy "Members can change votes on open suggestions"
  on public.votes for update to authenticated
  using (
    user_id = (select auth.uid())
    and public.is_suggestion_member(suggestion_id)
    and exists (
      select 1
      from public.suggestions s
      where s.id = votes.suggestion_id
        and s.suggested_by <> (select auth.uid())
        and public.is_movie_night_open(s.movie_night_id)
    )
  )
  with check (
    user_id = (select auth.uid())
    and public.is_suggestion_member(suggestion_id)
    and exists (
      select 1
      from public.suggestions s
      where s.id = votes.suggestion_id
        and s.suggested_by <> (select auth.uid())
        and public.is_movie_night_open(s.movie_night_id)
    )
  );

drop policy if exists "Members can remove their vote on others' suggestions" on public.votes;
create policy "Members can remove their vote on open suggestions"
  on public.votes for delete to authenticated
  using (
    user_id = (select auth.uid())
    and exists (
      select 1
      from public.suggestions s
      where s.id = votes.suggestion_id
        and s.suggested_by <> (select auth.uid())
        and public.is_movie_night_open(s.movie_night_id)
    )
  );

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
    and exists (
      select 1
      from public.group_members gm
      where gm.group_id = mn.group_id
        and gm.user_id = (select auth.uid())
    );

  return found;
end;
$$;

revoke all on function public.complete_movie_night(uuid) from public;
revoke all on function public.complete_movie_night(uuid) from anon;
grant execute on function public.complete_movie_night(uuid) to authenticated;
