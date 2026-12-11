-- Move suggestion caps from groups to individual movie nights. Carry each
-- group's current setting to its existing nights so current plans keep it.
alter table public.movie_nights
  add column max_suggestions_per_member integer,
  add constraint movie_nights_max_suggestions_check
    check (max_suggestions_per_member is null or max_suggestions_per_member between 1 and 20);

update public.movie_nights mn
set max_suggestions_per_member = g.max_suggestions_per_member
from public.groups g
where g.id = mn.group_id;

grant update (max_suggestions_per_member)
  on public.movie_nights to authenticated;

create or replace function public.enforce_movie_night_suggestion_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  suggestion_limit integer;
  current_suggestion_count integer;
begin
  -- Lock the event row so simultaneous suggestions cannot exceed its cap.
  select mn.max_suggestions_per_member
    into suggestion_limit
  from public.movie_nights mn
  where mn.id = new.movie_night_id
  for update of mn;

  if suggestion_limit is null then
    return new;
  end if;

  select count(*)
    into current_suggestion_count
  from public.suggestions s
  where s.movie_night_id = new.movie_night_id
    and s.suggested_by = new.suggested_by;

  if current_suggestion_count >= suggestion_limit then
    raise exception using
      errcode = '23514',
      message = 'Suggestion limit reached for this movie night.';
  end if;

  return new;
end;
$$;

revoke all on function public.enforce_movie_night_suggestion_limit() from public;
revoke all on function public.enforce_movie_night_suggestion_limit() from anon;

create or replace function public.guard_movie_night_location_changes()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    if (
      new.is_virtual
      or new.location_name is not null
      or new.location_address is not null
      or new.max_suggestions_per_member is not null
    ) and not public.can_manage_group(new.group_id) then
      raise exception 'Only a group Admin or Leader can set movie-night details';
    end if;
  elsif (
    old.is_virtual is distinct from new.is_virtual
    or old.location_name is distinct from new.location_name
    or old.location_address is distinct from new.location_address
    or old.max_suggestions_per_member is distinct from new.max_suggestions_per_member
  ) and not public.can_manage_group(new.group_id) then
    raise exception 'Only a group Admin or Leader can update movie-night details';
  elsif old.max_suggestions_per_member is distinct from new.max_suggestions_per_member
    and new.max_suggestions_per_member is not null
    and exists (
      select 1
      from public.suggestions s
      where s.movie_night_id = new.id
      group by s.suggested_by
      having count(*) > new.max_suggestions_per_member
    )
  then
    raise exception 'The suggestion limit cannot be lower than the number of movies already suggested by a member';
  end if;
  return new;
end;
$$;

-- The existing guard trigger is retained and now covers the per-night cap too.
alter table public.groups
  drop constraint if exists groups_max_suggestions_per_member_check;
alter table public.groups
  drop column max_suggestions_per_member;
