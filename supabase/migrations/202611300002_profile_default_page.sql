-- Store each user's preferred landing page with their app profile.
alter table public.profiles
  add column default_page text not null default 'account'
  check (default_page in ('account', 'movies', 'groups'));
