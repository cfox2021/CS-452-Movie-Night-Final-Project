-- Keep personal content settings separate from profile_details, which is
-- readable by shared group members. Unrated titles default to restricted.
create table if not exists public.user_preferences (
  user_id uuid primary key references public.profiles (user_id) on delete cascade,
  allow_mature_content boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.user_preferences enable row level security;

drop policy if exists "Users can view their own preferences" on public.user_preferences;
create policy "Users can view their own preferences"
  on public.user_preferences for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Users can create their own preferences" on public.user_preferences;
create policy "Users can create their own preferences"
  on public.user_preferences for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists "Users can update their own preferences" on public.user_preferences;
create policy "Users can update their own preferences"
  on public.user_preferences for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

grant select, insert, update on table public.user_preferences to authenticated;

alter table public.movies
  add column if not exists certification text not null default 'NR';

alter table public.groups
  add column if not exists max_suggestions_per_member integer;

alter table public.groups
  drop constraint if exists groups_max_suggestions_per_member_check;

alter table public.groups
  add constraint groups_max_suggestions_per_member_check
  check (max_suggestions_per_member is null or max_suggestions_per_member between 1 and 20);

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
  -- Locking the night serializes concurrent submissions for the same night,
  -- so two simultaneous inserts cannot both pass the count check.
  select g.max_suggestions_per_member
    into suggestion_limit
  from public.movie_nights mn
  join public.groups g on g.id = mn.group_id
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

drop trigger if exists enforce_movie_night_suggestion_limit on public.suggestions;
create trigger enforce_movie_night_suggestion_limit
  before insert on public.suggestions
  for each row execute function public.enforce_movie_night_suggestion_limit();

revoke all on function public.enforce_movie_night_suggestion_limit() from public;
revoke all on function public.enforce_movie_night_suggestion_limit() from anon;
