-- Convert the old 0-10 ratings to a five-star scale. Existing half-point
-- ratings are rounded to the nearest half star so all saved values remain
-- selectable in the new interface.
alter table public.viewings
  drop constraint if exists viewings_rating_check;

update public.viewings
set rating = round(rating) / 2
where rating is not null;

alter table public.viewings
  alter column rating type numeric(2, 1)
  using rating::numeric(2, 1);

alter table public.viewings
  add constraint viewings_rating_check
  check (
    rating is null
    or (rating between 0 and 5 and rating * 2 = trunc(rating * 2))
  );

alter table public.viewings
  drop constraint if exists viewings_review_check;

update public.viewings
set review = null
where review is not null and btrim(review) = '';

alter table public.viewings
  add constraint viewings_review_check
  check (review is null or (char_length(review) <= 5000 and char_length(btrim(review)) > 0));

create index viewings_review_movie_idx
  on public.viewings (movie_tmdb_id, user_id)
  where review is not null;

-- Keep profile extras separate from the public handle directory. RLS only
-- reveals them to the profile owner and people who currently share a group.
create table public.profile_details (
  user_id uuid primary key references public.profiles (user_id) on delete cascade,
  favorite_movie_tmdb_id bigint references public.movies (tmdb_id) on delete set null,
  avatar_path text,
  updated_at timestamptz not null default now(),
  constraint profile_details_avatar_path_owner check (
    avatar_path is null or avatar_path like user_id::text || '/%'
  )
);

alter table public.profile_details enable row level security;

create or replace function public.can_view_profile_details(target_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select target_user_id = (select auth.uid())
    or exists (
      select 1
      from public.group_members target_member
      join public.group_members viewer_member
        on viewer_member.group_id = target_member.group_id
      where target_member.user_id = target_user_id
        and viewer_member.user_id = (select auth.uid())
    );
$$;

revoke all on function public.can_view_profile_details(uuid) from public;
revoke all on function public.can_view_profile_details(uuid) from anon;
grant execute on function public.can_view_profile_details(uuid) to authenticated;

create or replace function public.can_view_profile_picture(target_user_id_text text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profile_details pd
    where pd.user_id::text = target_user_id_text
      and public.can_view_profile_details(pd.user_id)
  );
$$;

revoke all on function public.can_view_profile_picture(text) from public;
revoke all on function public.can_view_profile_picture(text) from anon;
grant execute on function public.can_view_profile_picture(text) to authenticated;

create policy "Users can view own and shared group profile details"
  on public.profile_details for select to authenticated
  using (public.can_view_profile_details(user_id));

create policy "Users can create their own profile details"
  on public.profile_details for insert to authenticated
  with check (user_id = (select auth.uid()));

create policy "Users can update their own profile details"
  on public.profile_details for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

grant select, insert, update on table public.profile_details to authenticated;

-- Personal history stays private unless the viewer shares at least one
-- current group with its owner. This also supports group-only profile views.
create policy "Group members can view shared watch histories"
  on public.viewings for select to authenticated
  using (
    user_id <> (select auth.uid())
    and public.can_view_profile_details(user_id)
  );

-- Private bucket: signed URLs are issued by the app after Storage RLS confirms
-- the viewer is the owner or currently shares a group with the profile owner.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'profile-pictures',
  'profile-pictures',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Owners and group peers can view profile pictures" on storage.objects;
create policy "Owners and group peers can view profile pictures"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'profile-pictures'
    and public.can_view_profile_picture((storage.foldername(name))[1])
  );

drop policy if exists "Users can upload their own profile pictures" on storage.objects;
create policy "Users can upload their own profile pictures"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'profile-pictures'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "Users can update their own profile pictures" on storage.objects;
create policy "Users can update their own profile pictures"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'profile-pictures'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'profile-pictures'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "Users can delete their own profile pictures" on storage.objects;
create policy "Users can delete their own profile pictures"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'profile-pictures'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
