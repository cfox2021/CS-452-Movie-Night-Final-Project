# Movie Night — Final Project Report

## Project summary

Movie Night is a browser based app for tracking the movies you watch, setting ratings and personal reviews, and helping groups plan what to watch. Members can create movie nights, suggest movies, vote, RSVP, and use a shared group chat. The movie information comes from TMDB.

## What did I learn?

- **Relational database design:** I learned how to model users, profiles, groups, memberships, invitations, movie nights, suggestions, votes, RSVPs, messages, and viewing history as related tables. Foreign keys, unique constraints, and checks help keep the data consistent.
- **Authentication and authorization are different:** Supabase Auth establishes who signed in. PostgreSQL Row Level Security (RLS) then determines which records that user can read or change. Hiding a control in the interface is not a substitute for a database policy.
- **Privacy needs to be designed into relationships:** A viewing is private to its owner by default. The policies allow other authenticated users to see it only when they share a group with its owner, supporting the app’s group profile and review features.
- **Concurrency affects business rules:** A suggestion limit cannot safely be enforced only by checking the count in the browser. The database trigger locks the movie-night row while checking the limit, so two submissions at nearly the same time cannot both exceed it.
- **External services need a safe boundary:** The browser calls a Supabase Edge Function for TMDB data. The TMDB credential is stored as a server-side function secret instead of being included in the static site’s JavaScript.

## Does the project integrate with AI?

No. The project does not use AI to recommend or generate movie information. TMDB supplies movie metadata, such as titles, release dates, posters, descriptions, and US ratings; it is a movie data service, not an AI feature.

## How did I use AI to build the project?

I used an AI coding assistant as a development partner to inspect the existing project, discuss the database model and security policies, implement and refine interface and backend code, draft SQL migrations, and troubleshoot issues. I guided the feature decisions and tested the app manually in the browser and against my Supabase project. AI assisted with development; it is not part of the app that users run.

## Why this project is interesting to me

I enjoy watching movies and thought it would be fun to do something revolving movies. I also was already aware of TMDB because I have previously looked into creating a Jellyfin media server, which also pulls in data from TMDB.

## Technical design

### Failover

The frontend is a static site hosted by GitHub Pages, but the app depends on Supabase for sign-in and database operations and on the Supabase Edge Function and TMDB for movie searches and details. There is no separately configured database, multi-region failover, or durable offline mode. If Supabase is unavailable, users cannot sign in or use database-backed features; if the TMDB request fails, movie search and details may be unavailable until the service recovers. The app reports request errors, but the user may need to retry. GitHub Pages can continue serving the static files during a backend outage, but that alone does not make the app’s data features available.

### Scaling

The static frontend can be served independently of the database. Supabase hosts authentication and PostgreSQL, and the Edge Function mediates TMDB requests. The schema has indexes for common lookups, such as a user’s watch history and a movie night’s suggestions. The project has not been load-tested or configured with a separate read replica, caching layer, or custom multi-region setup, so its behavior under large traffic or very large groups has not been measured.

### Performance

Watch history is sorted by each movie’s latest viewing date and displayed in pages of ten movies. The current implementation fetches the matching viewing records before grouping and paging them in the browser, so very large histories may need server-side pagination in a future version. Database indexes support common user, group, and movie-night queries. TMDB searches and certification lookups happen through the Edge Function rather than putting the TMDB credential in the frontend.

### Authentication and data security

Supabase Auth is the source of user identity, and the app uses email magic links. App-specific profile data is kept separately and linked to the Auth user. The frontend uses the Supabase publishable key; access to user data is protected by RLS policies and database constraints. A user’s viewing history is private by default, with group-scoped access for shared profile and review features. Group roles are checked by database policies and functions for administrative actions. The TMDB access token belongs in the Edge Function’s server-side secrets, not in frontend code or the repository.

### Concurrency and data integrity

The database uses primary keys, foreign keys, unique constraints, and validation checks to prevent invalid relationships and duplicate actions. For example, votes and RSVPs are unique per user and their movie-night item. When a movie night has a suggestion cap, a database trigger locks that movie-night row while it checks the member’s current suggestion count and accepts or rejects the new suggestion. This serializes competing submissions for that night and keeps the cap enforceable even when requests arrive at the same time.
