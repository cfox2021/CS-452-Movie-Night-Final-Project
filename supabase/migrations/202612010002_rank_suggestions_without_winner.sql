-- Movie nights are live polls; they no longer store an explicit selected movie.
-- Reopen any night that was locked by the previous choose-movie flow.
drop function if exists public.choose_movie_suggestion(uuid, uuid);

update public.movie_nights
set status = 'planning'
where status = 'decided';

-- Remove policies that reference the selected-movie column before dropping it.
drop policy if exists "Suggesters can remove unchosen suggestions before another yes vote" on public.suggestions;
drop policy if exists "Suggesters can remove before another yes vote" on public.suggestions;

alter table public.movie_nights
  drop constraint if exists movie_nights_selected_suggestion_same_night_fkey;
alter table public.movie_nights
  drop column if exists selected_suggestion_id;
alter table public.suggestions
  drop constraint if exists suggestions_id_movie_night_id_unique;

drop policy if exists "Members can create movie nights" on public.movie_nights;
drop policy if exists "Members can create movie nights in planning" on public.movie_nights;
create policy "Members can create movie nights in planning"
  on public.movie_nights for insert to authenticated
  with check (
    created_by = (select auth.uid())
    and status = 'planning'
    and public.is_group_member(group_id)
  );

revoke update on table public.movie_nights from authenticated;
grant update (title, scheduled_for) on table public.movie_nights to authenticated;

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
