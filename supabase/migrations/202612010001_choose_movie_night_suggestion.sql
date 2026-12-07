-- Let a group record one suggestion as its current movie choice.
alter table public.suggestions
  add constraint suggestions_id_movie_night_id_unique unique (id, movie_night_id);

alter table public.movie_nights
  add column selected_suggestion_id uuid;

alter table public.movie_nights
  add constraint movie_nights_selected_suggestion_same_night_fkey
  foreign key (selected_suggestion_id, id)
  references public.suggestions (id, movie_night_id)
  deferrable initially deferred;

-- Members create nights in planning state. Status and selection changes go
-- through the checked functions below rather than direct browser updates.
drop policy if exists "Members can create movie nights" on public.movie_nights;
create policy "Members can create movie nights in planning"
  on public.movie_nights for insert to authenticated
  with check (
    created_by = (select auth.uid())
    and status = 'planning'
    and public.is_group_member(group_id)
  );

revoke update on table public.movie_nights from authenticated;
grant update (title, scheduled_for) on table public.movie_nights to authenticated;

create or replace function public.choose_movie_suggestion(
  target_movie_night_id uuid,
  target_suggestion_id uuid
)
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
  set selected_suggestion_id = target_suggestion_id,
      status = 'decided'
  where mn.id = target_movie_night_id
    and mn.status in ('planning', 'decided')
    and (mn.scheduled_for is null or mn.scheduled_for > (select pg_catalog.now()))
    and exists (
      select 1
      from public.group_members gm
      where gm.group_id = mn.group_id
        and gm.user_id = (select auth.uid())
    )
    and exists (
      select 1
      from public.suggestions s
      where s.id = target_suggestion_id
        and s.movie_night_id = mn.id
    );

  return found;
end;
$$;

revoke all on function public.choose_movie_suggestion(uuid, uuid) from public;
revoke all on function public.choose_movie_suggestion(uuid, uuid) from anon;
grant execute on function public.choose_movie_suggestion(uuid, uuid) to authenticated;

-- Once chosen, a suggestion stays attached to the movie night as its choice.
drop policy if exists "Suggesters can remove before another yes vote" on public.suggestions;
create policy "Suggesters can remove unchosen suggestions before another yes vote"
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
    and not exists (
      select 1
      from public.movie_nights mn
      where mn.id = suggestions.movie_night_id
        and mn.selected_suggestion_id = suggestions.id
    )
  );
