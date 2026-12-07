-- The poll now supports only a yes vote. Existing no votes become abstentions.
delete from public.votes
where vote_value is false;

alter table public.votes
  drop constraint if exists votes_only_yes_votes_check;
alter table public.votes
  add constraint votes_only_yes_votes_check
  check (vote_value is true);

-- A vote can now be added or removed, but never changed to another value.
drop policy if exists "Members can change votes on open suggestions" on public.votes;
drop policy if exists "Members can change votes on others' suggestions" on public.votes;
drop policy if exists "Members can change their own vote" on public.votes;

revoke update on table public.votes from authenticated;
grant select, insert, delete on table public.votes to authenticated;
