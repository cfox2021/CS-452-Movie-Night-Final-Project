-- A suggestion counts as a yes vote from its author automatically. The author
-- cannot cast or remove that vote, and may remove the suggestion only until
-- another group member votes yes.

create or replace function public.add_suggester_yes_vote()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.votes (suggestion_id, user_id, vote_value)
  values (new.id, new.suggested_by, true)
  on conflict (suggestion_id, user_id)
  do update set vote_value = true, updated_at = now();

  return new;
end;
$$;

drop trigger if exists suggestions_add_suggester_yes_vote on public.suggestions;
create trigger suggestions_add_suggester_yes_vote
  after insert on public.suggestions
  for each row execute function public.add_suggester_yes_vote();

-- Apply the same rule to suggestions that existed before this migration.
insert into public.votes (suggestion_id, user_id, vote_value)
select id, suggested_by, true
from public.suggestions
on conflict (suggestion_id, user_id)
do update set vote_value = true, updated_at = now();

drop policy if exists "Suggesters can remove their suggestions" on public.suggestions;
create policy "Suggesters can remove before another yes vote"
  on public.suggestions for delete to authenticated
  using (
    suggested_by = (select auth.uid())
    and not exists (
      select 1
      from public.votes v
      where v.suggestion_id = suggestions.id
        and v.user_id <> (select auth.uid())
        and v.vote_value is true
    )
  );

drop policy if exists "Members can vote for themselves" on public.votes;
create policy "Members can vote on others' suggestions"
  on public.votes for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and public.is_suggestion_member(suggestion_id)
    and exists (
      select 1
      from public.suggestions s
      where s.id = suggestion_id
        and s.suggested_by <> (select auth.uid())
    )
  );

drop policy if exists "Members can change their own vote" on public.votes;
create policy "Members can change votes on others' suggestions"
  on public.votes for update to authenticated
  using (
    user_id = (select auth.uid())
    and public.is_suggestion_member(suggestion_id)
    and exists (
      select 1
      from public.suggestions s
      where s.id = suggestion_id
        and s.suggested_by <> (select auth.uid())
    )
  )
  with check (
    user_id = (select auth.uid())
    and public.is_suggestion_member(suggestion_id)
    and exists (
      select 1
      from public.suggestions s
      where s.id = suggestion_id
        and s.suggested_by <> (select auth.uid())
    )
  );

drop policy if exists "Members can remove their own vote" on public.votes;
create policy "Members can remove their vote on others' suggestions"
  on public.votes for delete to authenticated
  using (
    user_id = (select auth.uid())
    and exists (
      select 1
      from public.suggestions s
      where s.id = suggestion_id
        and s.suggested_by <> (select auth.uid())
    )
  );
