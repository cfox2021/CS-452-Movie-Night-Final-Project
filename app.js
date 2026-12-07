import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./config.js";

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const loginForm = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const sendLinkButton = document.querySelector("#send-link");
const status = document.querySelector("#status");
const profileSection = document.querySelector("#profile-section");
const profileForm = document.querySelector("#profile-form");
const displayNameInput = document.querySelector("#display-name");
const defaultPageInput = document.querySelector("#default-page");
const timeZoneInput = document.querySelector("#time-zone");
const profileStatus = document.querySelector("#profile-status");
const saveProfileButton = document.querySelector("#save-profile");
const signOutButton = document.querySelector("#sign-out");
const pageTabs = document.querySelector("#page-tabs");
const pageTabButtons = Array.from(document.querySelectorAll("[data-page-tab]"));
const pagePanels = Array.from(document.querySelectorAll("[role='tabpanel']"));
const movieSearchForm = document.querySelector("#movie-search-form");
const movieQueryInput = document.querySelector("#movie-query");
const movieSearchButton = document.querySelector("#movie-search-button");
const movieSearchStatus = document.querySelector("#movie-search-status");
const movieResults = document.querySelector("#movie-results");
const movieDetailDialog = document.querySelector("#movie-detail-dialog");
const movieDetailContent = document.querySelector("#movie-detail-content");
const closeMovieDetailButton = document.querySelector("#close-movie-detail");
const viewingForm = document.querySelector("#viewing-form");
const watchedDateInput = document.querySelector("#watched-date");
const movieRatingInput = document.querySelector("#movie-rating");
const movieReviewInput = document.querySelector("#movie-review");
const saveViewingButton = document.querySelector("#save-viewing");
const viewingStatus = document.querySelector("#viewing-status");
const watchHistoryStatus = document.querySelector("#watch-history-status");
const watchHistoryList = document.querySelector("#watch-history-list");
const createGroupForm = document.querySelector("#create-group-form");
const groupNameInput = document.querySelector("#group-name");
const createGroupButton = document.querySelector("#create-group-button");
const groupsStatus = document.querySelector("#groups-status");
const groupsList = document.querySelector("#groups-list");
const invitationsStatus = document.querySelector("#invitations-status");
const invitationsList = document.querySelector("#invitations-list");

let activeUserId = null;
let profileLoadVersion = 0;
let movieSearchVersion = 0;
let movieDetailVersion = 0;
let watchHistoryVersion = 0;
let groupsLoadVersion = 0;
let activeDetailMovie = null;
let activePage = "account";
let profilePreferencesLoadedFor = null;
let activeTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
let movieNightArchiveTimer = null;
const expandedMovieNightIds = new Set();

function populateTimeZoneOptions() {
  const builtInTimeZones = typeof Intl.supportedValuesOf === "function"
    ? Intl.supportedValuesOf("timeZone")
    : ["America/Denver", "America/Los_Angeles", "America/Chicago", "America/New_York", "Europe/London", "Europe/Paris", "Asia/Tokyo", "Australia/Sydney"];
  const zones = new Set(["UTC", activeTimeZone, ...builtInTimeZones]);
  const regions = new Map();
  for (const zone of [...zones].sort()) {
    const separator = zone.indexOf("/");
    const region = separator === -1 ? "Other" : zone.slice(0, separator);
    if (!regions.has(region)) regions.set(region, []);
    regions.get(region).push(zone);
  }

  for (const [region, regionZones] of [...regions.entries()].sort(([first], [second]) => first.localeCompare(second))) {
    const group = document.createElement("optgroup");
    group.label = region;
    for (const zone of regionZones) {
      const option = document.createElement("option");
      option.value = zone;
      option.textContent = zone;
      group.append(option);
    }
    timeZoneInput.append(group);
  }
}

populateTimeZoneOptions();

function ensureTimeZoneOption(timeZone) {
  if (Array.from(timeZoneInput.options).some((option) => option.value === timeZone)) return;

  const separator = timeZone.indexOf("/");
  const region = separator === -1 ? "Other" : timeZone.slice(0, separator);
  let group = Array.from(timeZoneInput.querySelectorAll("optgroup")).find((optionGroup) => optionGroup.label === region);
  if (!group) {
    group = document.createElement("optgroup");
    group.label = region;
    timeZoneInput.append(group);
  }
  const option = document.createElement("option");
  option.value = timeZone;
  option.textContent = timeZone;
  group.append(option);
}

function isValidTimeZone(timeZone) {
  try {
    new Intl.DateTimeFormat(undefined, { timeZone }).format();
    return true;
  } catch {
    return false;
  }
}

function formatDateTimeInTimeZone(isoDate, timeZone = activeTimeZone) {
  const date = new Date(isoDate);
  const safeTimeZone = isValidTimeZone(timeZone) ? timeZone : "UTC";
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: safeTimeZone,
  }).format(date);
}

function dateTimeLocalToIso(value, timeZone) {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(value);
  if (!match || !isValidTimeZone(timeZone)) return null;

  const [, yearText, monthText, dayText, hourText, minuteText] = match;
  const desired = {
    year: Number(yearText),
    month: Number(monthText),
    day: Number(dayText),
    hour: Number(hourText),
    minute: Number(minuteText),
    second: 0,
  };
  const desiredAsUtc = Date.UTC(desired.year, desired.month - 1, desired.day, desired.hour, desired.minute);
  let candidate = desiredAsUtc;
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const parts = Object.fromEntries(
      formatter.formatToParts(new Date(candidate))
        .filter((part) => part.type !== "literal")
        .map((part) => [part.type, Number(part.value)]),
    );
    const representedAsUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
    const difference = desiredAsUtc - representedAsUtc;
    if (difference === 0) return new Date(candidate).toISOString();
    candidate += difference;
  }

  // Reject local times skipped by a daylight-saving transition.
  return null;
}

function setActivePage(page) {
  const knownPages = ["account", "movies", "groups"];
  activePage = knownPages.includes(page) ? page : "account";

  for (const button of pageTabButtons) {
    const selected = button.dataset.pageTab === activePage;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
  }
  for (const panel of pagePanels) {
    panel.hidden = panel.id !== `page-${activePage}`;
  }
}

setActivePage("account");

function localDateString(date = new Date()) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 10);
}

function formatViewingDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? dateString
    : new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" }).format(date);
}

function posterUrl(path, size = "w342") {
  return typeof path === "string" && path.startsWith("/")
    ? `https://image.tmdb.org/t/p/${size}${path}`
    : null;
}

function makePoster(path, title, size = "w342") {
  const url = posterUrl(path, size);
  if (!url) {
    const placeholder = document.createElement("div");
    placeholder.className = "poster-placeholder";
    placeholder.setAttribute("aria-label", "No poster available");
    placeholder.textContent = "No poster";
    return placeholder;
  }

  const image = document.createElement("img");
  image.className = "movie-poster";
  image.src = url;
  image.alt = `${title} poster`;
  image.loading = "lazy";
  image.addEventListener("error", () => image.remove());
  return image;
}

function movieYear(movie) {
  return typeof movie.release_date === "string" && movie.release_date.length >= 4
    ? movie.release_date.slice(0, 4)
    : "Release year unknown";
}

function renderMovieResults(movies) {
  movieResults.replaceChildren();

  for (const movie of movies) {
    const card = document.createElement("article");
    card.className = "movie-result";
    card.append(makePoster(movie.poster_path, movie.title));

    const info = document.createElement("div");
    info.className = "movie-result-info";
    const title = document.createElement("h3");
    title.textContent = movie.title;
    const year = document.createElement("p");
    year.className = "field-help";
    year.textContent = movieYear(movie);
    const overview = document.createElement("p");
    overview.className = "movie-overview-preview";
    overview.textContent = movie.overview || "No overview is available.";
    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.textContent = "View details";
    detailsButton.addEventListener("click", () => void loadMovieDetails(movie.id));

    info.append(title, year, overview, detailsButton);
    card.append(info);
    movieResults.append(card);
  }
}

function renderWatchHistory(entries) {
  watchHistoryList.replaceChildren();

  for (const entry of entries) {
    const movie = Array.isArray(entry.movies) ? entry.movies[0] : entry.movies;
    if (!movie) continue;

    const card = document.createElement("article");
    card.className = "watch-history-entry";
    card.append(makePoster(movie.poster_path, movie.title));

    const info = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = movie.title;
    const meta = document.createElement("p");
    meta.className = "watch-history-meta";
    const rating = entry.rating === null ? null : Number(entry.rating);
    meta.textContent = `${formatViewingDate(entry.watched_at)} · ${rating === null ? "Not rated" : `Your rating: ${rating.toFixed(1)}/10`}`;
    info.append(title, meta);

    if (entry.review) {
      const review = document.createElement("p");
      review.className = "watch-history-review";
      review.textContent = entry.review;
      info.append(review);
    }

    card.append(info);
    watchHistoryList.append(card);
  }
}

async function loadWatchHistory(userId) {
  const requestVersion = ++watchHistoryVersion;
  watchHistoryStatus.textContent = "Loading your private watch history...";

  let data;
  let error;
  try {
    ({ data, error } = await supabase
      .from("viewings")
      .select("id, watched_at, rating, review, movies(tmdb_id, title, release_date, poster_path)")
      .eq("user_id", userId)
      .order("watched_at", { ascending: false }));
  } catch (requestError) {
    if (requestVersion === watchHistoryVersion && activeUserId === userId) {
      const message = requestError instanceof Error ? requestError.message : "network request failed";
      watchHistoryStatus.textContent = `Could not load your watch history: ${message}`;
    }
    return;
  }

  if (requestVersion !== watchHistoryVersion || activeUserId !== userId) return;
  if (error) {
    watchHistoryStatus.textContent = `Could not load your watch history: ${error.message}`;
    return;
  }

  const entries = Array.isArray(data) ? data : [];
  renderWatchHistory(entries);
  watchHistoryStatus.textContent = entries.length
    ? `${entries.length} movie${entries.length === 1 ? "" : "s"} in your history.`
    : "Your watch history is empty. Open a movie's details to log one.";
}

function relatedRow(value) {
  return Array.isArray(value) ? value[0] : value;
}

async function searchUsersForInvite(groupId, query, resultsElement, statusElement) {
  const searchText = query.trim();
  if (searchText.length < 2 || searchText.length > 40) {
    statusElement.textContent = "Enter at least 2 characters of a display name.";
    return;
  }

  const userId = activeUserId;
  statusElement.textContent = "Searching display names...";
  resultsElement.replaceChildren();

  const { data, error } = await supabase
    .from("profiles")
    .select("user_id, display_name")
    .ilike("display_name", `${searchText}%`)
    .limit(10);

  if (error) {
    statusElement.textContent = `Could not search profiles: ${error.message}`;
    return;
  }
  if (userId !== activeUserId) return;

  const candidates = (data ?? []).filter((profile) => profile.user_id !== userId);
  if (!candidates.length) {
    statusElement.textContent = "No other profiles match that display name.";
    return;
  }

  statusElement.textContent = "Choose the person you want to invite.";
  for (const profile of candidates) {
    const result = document.createElement("div");
    result.className = "invite-result";
    const name = document.createElement("span");
    name.textContent = profile.display_name;
    const inviteButton = document.createElement("button");
    inviteButton.type = "button";
    inviteButton.textContent = "Invite";
    inviteButton.addEventListener("click", async () => {
      inviteButton.disabled = true;
      const { data: members, error: membersError } = await supabase
        .from("group_members")
        .select("user_id")
        .eq("group_id", groupId);

      if (membersError) {
        statusElement.textContent = `Could not check group membership: ${membersError.message}`;
        inviteButton.disabled = false;
        return;
      }
      if (members?.some((member) => member.user_id === profile.user_id)) {
        statusElement.textContent = `${profile.display_name} is already in this group.`;
        inviteButton.disabled = false;
        return;
      }

      const { error: inviteError } = await supabase.from("group_invites").insert({
        group_id: groupId,
        invited_user_id: profile.user_id,
        invited_by: userId,
      });

      if (inviteError?.code === "23505") {
        statusElement.textContent = "That person already has a pending invitation.";
        inviteButton.textContent = "Already invited";
      } else if (inviteError) {
        statusElement.textContent = `Could not send invitation: ${inviteError.message}`;
        inviteButton.disabled = false;
      } else {
        statusElement.textContent = `Invitation sent to ${profile.display_name}.`;
        inviteButton.textContent = "Invitation sent";
      }
    });
    result.append(name, inviteButton);
    resultsElement.append(result);
  }
}

async function createMovieNight(groupId, title, scheduledFor, statusElement, button) {
  const userId = activeUserId;
  if (!userId) {
    statusElement.textContent = "Sign in before creating a movie night.";
    return;
  }

  button.disabled = true;
  statusElement.textContent = "Creating movie night...";
  try {
    const { error } = await supabase.from("movie_nights").insert({
      group_id: groupId,
      created_by: userId,
      title,
      scheduled_for: scheduledFor,
      status: "planning",
    });

    if (error) {
      statusElement.textContent = `Could not create movie night: ${error.message}`;
      return;
    }
    if (userId !== activeUserId) return;

    statusElement.textContent = `Created ${title}.`;
    await loadGroupsAndInvites(userId);
  } catch (error) {
    if (userId === activeUserId) {
      const message = error instanceof Error ? error.message : "database request failed";
      statusElement.textContent = `Could not create movie night: ${message}`;
    }
  } finally {
    button.disabled = false;
  }
}

async function addMovieSuggestion(movieNightId, movie, statusElement, button) {
  const userId = activeUserId;
  if (!userId) {
    statusElement.textContent = "Sign in before suggesting a movie.";
    return;
  }

  button.disabled = true;
  statusElement.textContent = `Adding ${movie.title} to the suggestions...`;
  try {
    const { error: movieError } = await supabase.from("movies").upsert(
      {
        tmdb_id: movie.id,
        title: movie.title,
        release_date: movie.release_date || null,
        poster_path: movie.poster_path || null,
        overview: movie.overview || null,
      },
      { onConflict: "tmdb_id" },
    );

    if (movieError) throw movieError;
    if (userId !== activeUserId) return;

    const { error: suggestionError } = await supabase.from("suggestions").insert({
      movie_night_id: movieNightId,
      movie_tmdb_id: movie.id,
      suggested_by: userId,
    });

    if (suggestionError?.code === "23505") {
      statusElement.textContent = "That movie is already suggested for this night.";
      return;
    }
    if (suggestionError) throw suggestionError;
    statusElement.textContent = `Suggested ${movie.title}.`;
    await loadGroupsAndInvites(userId);
  } catch (error) {
    if (userId === activeUserId) {
      const message = error instanceof Error ? error.message : "database request failed";
      statusElement.textContent = `Could not add suggestion: ${message}`;
    }
  } finally {
    button.disabled = false;
  }
}

async function searchMoviesForNight(movieNightId, query, resultsElement, statusElement) {
  const searchText = query.trim();
  if (searchText.length < 2 || searchText.length > 100) {
    statusElement.textContent = "Enter a movie title between 2 and 100 characters.";
    return;
  }

  const userId = activeUserId;
  statusElement.textContent = "Searching TMDB...";
  resultsElement.replaceChildren();
  try {
    const { data, error } = await supabase.functions.invoke("tmdb-search", {
      body: { action: "search", query: searchText },
    });

    if (error) {
      statusElement.textContent = `Could not search movies: ${error.message}`;
      return;
    }
    if (userId !== activeUserId) return;

    const movies = Array.isArray(data?.results) ? data.results : [];
    if (!movies.length) {
      statusElement.textContent = "No movies found for that title.";
      return;
    }

    statusElement.textContent = "Choose a movie to suggest.";
    for (const movie of movies) {
      const result = document.createElement("div");
      result.className = "night-movie-result";
      result.append(makePoster(movie.poster_path, movie.title, "w185"));
      const name = document.createElement("span");
      name.textContent = `${movie.title} (${movieYear(movie)})`;
      const addButton = document.createElement("button");
      addButton.type = "button";
      addButton.textContent = "Suggest";
      addButton.addEventListener("click", () => {
        void addMovieSuggestion(movieNightId, movie, statusElement, addButton);
      });
      result.append(name, addButton);
      resultsElement.append(result);
    }
  } catch (error) {
    if (userId === activeUserId) {
      const message = error instanceof Error ? error.message : "network request failed";
      statusElement.textContent = `Could not search movies: ${message}`;
    }
  }
}

async function toggleVote(suggestionId, alreadyVoted, statusElement, button) {
  const userId = activeUserId;
  if (!userId) return;

  button.disabled = true;
  statusElement.textContent = alreadyVoted ? "Removing your vote..." : "Recording your vote...";
  try {
    if (alreadyVoted) {
      const { data, error } = await supabase
        .from("votes")
        .delete()
        .eq("suggestion_id", suggestionId)
        .eq("user_id", userId)
        .select("suggestion_id")
        .maybeSingle();

      if (error) throw error;
      if (!data) throw new Error("Your vote was not found. Refresh the group and try again.");
    } else {
      const { error } = await supabase.from("votes").insert({
        suggestion_id: suggestionId,
        user_id: userId,
        vote_value: true,
      });
      if (error) throw error;
    }

    if (userId === activeUserId) await loadGroupsAndInvites(userId);
  } catch (error) {
    if (userId === activeUserId) {
      const message = error instanceof Error ? error.message : "database request failed";
      statusElement.textContent = `Could not update your vote: ${message}`;
      button.disabled = false;
    }
  }
}

async function removeSuggestion(suggestionId, statusElement, button) {
  const userId = activeUserId;
  if (!userId) return;

  button.disabled = true;
  statusElement.textContent = "Removing your suggestion...";
  try {
    const { data, error } = await supabase
      .from("suggestions")
      .delete()
      .eq("id", suggestionId)
      .select("id")
      .maybeSingle();

    if (error) throw error;
    if (!data) {
      statusElement.textContent = "You can remove this suggestion only until another member votes yes.";
      button.disabled = false;
      return;
    }
    if (userId !== activeUserId) return;

    statusElement.textContent = "Suggestion removed.";
    await loadGroupsAndInvites(userId);
  } catch (error) {
    if (userId === activeUserId) {
      const message = error instanceof Error ? error.message : "database request failed";
      statusElement.textContent = `Could not remove suggestion: ${message}`;
      button.disabled = false;
    }
  }
}

function movieNightIsPast(night, now = Date.now()) {
  if (night.status === "completed" || night.status === "cancelled") return true;
  if (!night.scheduled_for) return false;
  const scheduledAt = Date.parse(night.scheduled_for);
  return Number.isFinite(scheduledAt) && now >= scheduledAt + 12 * 60 * 60 * 1000;
}

function suggestionVoteCount(suggestion) {
  const votes = Array.isArray(suggestion.votes) ? suggestion.votes : [];
  return 1 + votes.filter((vote) => vote.user_id !== suggestion.suggested_by).length;
}

async function markMovieNightFinished(movieNightId, statusElement, button) {
  const userId = activeUserId;
  if (!userId) return;

  button.disabled = true;
  statusElement.textContent = "Marking movie night finished...";
  const { data, error } = await supabase.rpc("complete_movie_night", {
    target_movie_night_id: movieNightId,
  });

  if (error) {
    statusElement.textContent = `Could not mark movie night finished: ${error.message}`;
    button.disabled = false;
    return;
  }
  if (data !== true) {
    statusElement.textContent = "A group member can mark this finished once its scheduled time arrives.";
    button.disabled = false;
    return;
  }
  if (userId === activeUserId) await loadGroupsAndInvites(userId);
}

function renderMovieNight(night) {
  const card = document.createElement("details");
  card.className = "movie-night-card";
  card.open = expandedMovieNightIds.has(night.id);
  card.addEventListener("toggle", () => {
    if (card.open) expandedMovieNightIds.add(night.id);
    else expandedMovieNightIds.delete(night.id);
  });

  const summary = document.createElement("summary");
  summary.className = "movie-night-summary";
  const heading = document.createElement("span");
  heading.className = "movie-night-title";
  heading.textContent = night.title;
  const schedule = document.createElement("span");
  schedule.className = "movie-night-schedule";
  schedule.textContent = night.scheduled_for
    ? formatDateTimeInTimeZone(night.scheduled_for)
    : "No date set";
  summary.append(heading, schedule);
  card.append(summary);

  const content = document.createElement("div");
  content.className = "movie-night-content";
  const isPast = movieNightIsPast(night);
  const nightSuggestions = Array.isArray(night.suggestions) ? [...night.suggestions] : [];
  nightSuggestions.sort((first, second) => {
    const voteDifference = suggestionVoteCount(second) - suggestionVoteCount(first);
    if (voteDifference !== 0) return voteDifference;

    const firstTitle = relatedRow(first.movies)?.title ?? "";
    const secondTitle = relatedRow(second.movies)?.title ?? "";
    return firstTitle.localeCompare(secondTitle, undefined, { sensitivity: "base" })
      || String(first.id).localeCompare(String(second.id));
  });
  if (night.status === "completed") {
    const finished = document.createElement("p");
    finished.className = "movie-night-state";
    finished.textContent = "Marked finished by a group member.";
    content.append(finished);
  } else if (night.status === "cancelled") {
    const cancelled = document.createElement("p");
    cancelled.className = "movie-night-state";
    cancelled.textContent = "This movie night was cancelled.";
    content.append(cancelled);
  }
  const suggestions = document.createElement("div");
  suggestions.className = "suggestion-list";
  const rankingNote = document.createElement("p");
  rankingNote.className = "suggestion-order-note field-help";
  rankingNote.textContent = "Sorted by vote count; ties are alphabetical. Your group decides what to watch.";
  content.append(rankingNote);
  if (!nightSuggestions.length) {
    const empty = document.createElement("p");
    empty.className = "field-help";
    empty.textContent = "No movies suggested yet.";
    suggestions.append(empty);
  }

  for (const suggestion of nightSuggestions) {
    const movie = relatedRow(suggestion.movies);
    if (!movie) continue;
    const suggestionCard = document.createElement("div");
    suggestionCard.className = "suggestion-card";
    suggestionCard.append(makePoster(movie.poster_path, movie.title));

    const info = document.createElement("div");
    info.className = "suggestion-info";
    const movieTitle = document.createElement("h5");
    movieTitle.textContent = movie.title;
    const votes = Array.isArray(suggestion.votes) ? suggestion.votes : [];
    const totalVotes = suggestionVoteCount(suggestion);
    const voteSummary = document.createElement("p");
    voteSummary.className = "vote-summary";
    voteSummary.textContent = `${totalVotes} vote${totalVotes === 1 ? "" : "s"}`;

    const ownVote = votes.find((vote) => vote.user_id === activeUserId);
    const voteStatus = document.createElement("p");
    voteStatus.className = "vote-status";
    if (suggestion.suggested_by === activeUserId) {
      const ownSuggestionNote = document.createElement("p");
      ownSuggestionNote.className = "own-suggestion-note";
      ownSuggestionNote.textContent = "Your suggestion; your vote is automatically included.";
      info.append(movieTitle, voteSummary, ownSuggestionNote);

      const hasOtherVote = votes.some(
        (vote) => vote.user_id !== suggestion.suggested_by && vote.vote_value === true,
      );
      if (!hasOtherVote && !isPast && night.status === "planning") {
        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-suggestion-button secondary-button";
        removeButton.textContent = "Remove suggestion";
        removeButton.addEventListener("click", () => {
          void removeSuggestion(suggestion.id, voteStatus, removeButton);
        });
        info.append(removeButton, voteStatus);
      } else if (hasOtherVote) {
        const lockedNote = document.createElement("p");
        lockedNote.className = "field-help";
        lockedNote.textContent = "Another member voted for this movie, so this suggestion can no longer be removed.";
        info.append(lockedNote);
      } else {
        const closedNote = document.createElement("p");
        closedNote.className = "field-help";
        closedNote.textContent = "This movie night is closed, so its suggestions can no longer be changed.";
        info.append(closedNote);
      }
    } else {
      info.append(movieTitle, voteSummary);
      if (isPast || night.status !== "planning") {
        const closedVoteNote = document.createElement("p");
        closedVoteNote.className = "field-help";
        closedVoteNote.textContent = "Voting is closed for this movie night.";
        info.append(closedVoteNote);
      } else {
        const voteActions = document.createElement("div");
        voteActions.className = "vote-actions";
        const voteButton = document.createElement("button");
        voteButton.type = "button";
        voteButton.className = "vote-button";
        voteButton.textContent = "Vote";
        voteButton.setAttribute("aria-pressed", String(ownVote?.vote_value === true));
        if (ownVote?.vote_value === true) voteButton.classList.add("vote-selected");
        voteButton.addEventListener("click", () => {
          void toggleVote(suggestion.id, ownVote?.vote_value === true, voteStatus, voteButton);
        });
        voteActions.append(voteButton);
        info.append(voteActions, voteStatus);
      }
    }
    suggestionCard.append(info);
    suggestions.append(suggestionCard);
  }
  content.append(suggestions);

  if (!isPast && night.status === "planning") {
    const searchForm = document.createElement("form");
    searchForm.className = "night-suggestion-form";
    const searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.minLength = 2;
    searchInput.maxLength = 100;
    searchInput.placeholder = "Search a movie to suggest";
    searchInput.setAttribute("aria-label", `Search a movie to suggest for ${night.title}`);
    searchInput.required = true;
    const searchButton = document.createElement("button");
    searchButton.type = "submit";
    searchButton.textContent = "Find movie";
    const searchStatus = document.createElement("p");
    searchStatus.className = "night-search-status status";
    searchStatus.setAttribute("role", "status");
    searchStatus.setAttribute("aria-live", "polite");
    const searchResults = document.createElement("div");
    searchResults.className = "night-search-results";
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      void searchMoviesForNight(night.id, searchInput.value, searchResults, searchStatus);
    });
    searchForm.append(searchInput, searchButton, searchStatus, searchResults);
    content.append(searchForm);
  } else if (night.status !== "completed" && night.status !== "cancelled") {
    const closed = document.createElement("p");
    closed.className = "field-help";
    closed.textContent = isPast
      ? "This movie night is in the past and is no longer accepting suggestions."
      : "This movie night is no longer accepting suggestions.";
    content.append(closed);
  }

  if (night.status !== "completed" && night.status !== "cancelled" && night.scheduled_for) {
    const scheduledAt = Date.parse(night.scheduled_for);
    if (Number.isFinite(scheduledAt) && scheduledAt <= Date.now()) {
      const finishStatus = document.createElement("p");
      finishStatus.className = "finish-night-status status";
      finishStatus.setAttribute("role", "status");
      finishStatus.setAttribute("aria-live", "polite");
      const finishButton = document.createElement("button");
      finishButton.type = "button";
      finishButton.className = "finish-night-button";
      finishButton.textContent = "Mark as finished";
      finishButton.addEventListener("click", () => {
        void markMovieNightFinished(night.id, finishStatus, finishButton);
      });
      content.append(finishButton, finishStatus);
    }
  }

  card.append(content);
  return card;
}

function renderGroups(memberships) {
  groupsList.replaceChildren();
  if (!memberships.length) {
    groupsStatus.textContent = "You are not in a group yet. Create one or accept an invitation.";
    return;
  }

  groupsStatus.textContent = `${memberships.length} group${memberships.length === 1 ? "" : "s"}.`;
  for (const membership of memberships) {
    const group = relatedRow(membership.groups);
    if (!group) continue;

    const card = document.createElement("article");
    card.className = "group-card";
    const heading = document.createElement("h3");
    heading.textContent = group.name;
    const role = document.createElement("p");
    role.textContent = membership.role === "owner" ? "You created this group." : "You are a member.";
    card.append(heading, role);

    const createNightForm = document.createElement("form");
    createNightForm.className = "create-night-form";
    const nightName = document.createElement("input");
    nightName.type = "text";
    nightName.minLength = 2;
    nightName.maxLength = 80;
    nightName.placeholder = "Movie night name";
    nightName.setAttribute("aria-label", `Name a movie night for ${group.name}`);
    nightName.required = true;
    const scheduledFor = document.createElement("input");
    scheduledFor.type = "datetime-local";
    scheduledFor.setAttribute("aria-label", `Optional date and time for ${group.name} movie night`);
    const scheduleTimeZone = document.createElement("p");
    scheduleTimeZone.className = "night-time-zone field-help";
    scheduleTimeZone.textContent = `Date and time use ${activeTimeZone}. Set a date to enable finishing and automatic past-night sorting.`;
    const createNightButton = document.createElement("button");
    createNightButton.type = "submit";
    createNightButton.textContent = "Create movie night";
    const createNightStatus = document.createElement("p");
    createNightStatus.className = "night-create-status status";
    createNightStatus.setAttribute("role", "status");
    createNightStatus.setAttribute("aria-live", "polite");
    createNightForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const title = nightName.value.trim();
      if (title.length < 2 || title.length > 80) {
        createNightStatus.textContent = "Movie night names must be 2 to 80 characters.";
        return;
      }
      const dateValue = scheduledFor.value;
      const scheduledForIso = dateValue ? dateTimeLocalToIso(dateValue, activeTimeZone) : null;
      if (dateValue && !scheduledForIso) {
        createNightStatus.textContent = "That local time is invalid or skipped by a daylight-saving change. Choose another time.";
        return;
      }
      void createMovieNight(group.id, title, scheduledForIso, createNightStatus, createNightButton);
    });
    createNightForm.append(nightName, scheduledFor, createNightButton, scheduleTimeZone, createNightStatus);
    card.append(createNightForm);

    const nights = Array.isArray(group.movie_nights) ? [...group.movie_nights] : [];
    const now = Date.now();
    const upcomingNights = nights
      .filter((night) => !movieNightIsPast(night, now))
      .sort((first, second) => {
        const firstTime = first.scheduled_for ? Date.parse(first.scheduled_for) : Number.POSITIVE_INFINITY;
        const secondTime = second.scheduled_for ? Date.parse(second.scheduled_for) : Number.POSITIVE_INFINITY;
        return firstTime - secondTime || first.title.localeCompare(second.title);
      });
    const pastNights = nights
      .filter((night) => movieNightIsPast(night, now))
      .sort((first, second) => {
        const firstTime = first.scheduled_for ? Date.parse(first.scheduled_for) : Date.parse(first.created_at ?? "") || 0;
        const secondTime = second.scheduled_for ? Date.parse(second.scheduled_for) : Date.parse(second.created_at ?? "") || 0;
        return secondTime - firstTime;
      });
    const upcomingHeading = document.createElement("h4");
    upcomingHeading.className = "group-nights-heading";
    upcomingHeading.textContent = "Upcoming movie nights";
    card.append(upcomingHeading);
    if (!nights.length) {
      const empty = document.createElement("p");
      empty.className = "field-help";
      empty.textContent = "No movie nights yet. Create one to start collecting suggestions.";
      card.append(empty);
    } else {
      const upcomingList = document.createElement("div");
      upcomingList.className = "movie-night-list";
      if (!upcomingNights.length) {
        const emptyUpcoming = document.createElement("p");
        emptyUpcoming.className = "field-help";
        emptyUpcoming.textContent = "No upcoming movie nights.";
        upcomingList.append(emptyUpcoming);
      } else {
        for (const night of upcomingNights) upcomingList.append(renderMovieNight(night));
      }
      card.append(upcomingList);
    }

    const pastHeading = document.createElement("h4");
    pastHeading.className = "group-nights-heading past-nights-heading";
    pastHeading.textContent = "Past movie nights";
    card.append(pastHeading);
    const pastList = document.createElement("div");
    pastList.className = "movie-night-list past-movie-night-list";
    if (pastNights.length) {
      for (const night of pastNights) pastList.append(renderMovieNight(night));
    } else {
      const emptyPast = document.createElement("p");
      emptyPast.className = "field-help";
      emptyPast.textContent = "Past movie nights will appear here after they finish.";
      pastList.append(emptyPast);
    }
    card.append(pastList);

    const details = document.createElement("details");
    details.className = "group-invite-details";
    const summary = document.createElement("summary");
    summary.textContent = "Invite a friend";
    const form = document.createElement("form");
    form.className = "group-invite-form";
    const input = document.createElement("input");
    input.type = "search";
    input.minLength = 2;
    input.maxLength = 40;
    input.placeholder = "Display name starts with...";
    input.setAttribute("aria-label", `Search display names to invite to ${group.name}`);
    input.required = true;
    const findButton = document.createElement("button");
    findButton.type = "submit";
    findButton.textContent = "Find person";
    const inviteStatus = document.createElement("p");
    inviteStatus.className = "group-invite-status status";
    inviteStatus.setAttribute("role", "status");
    inviteStatus.setAttribute("aria-live", "polite");
    const results = document.createElement("div");
    results.className = "group-search-results";

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      void searchUsersForInvite(group.id, input.value, results, inviteStatus);
    });
    form.append(input, findButton, inviteStatus, results);
    details.append(summary, form);
    card.append(details);
    groupsList.append(card);
  }
}

function scheduleMovieNightArchiveRefresh(memberships, userId) {
  if (movieNightArchiveTimer !== null) window.clearTimeout(movieNightArchiveTimer);
  movieNightArchiveTimer = null;

  const now = Date.now();
  let nextTransitionTime = Number.POSITIVE_INFINITY;
  for (const membership of memberships) {
    const group = relatedRow(membership.groups);
    const nights = Array.isArray(group?.movie_nights) ? group.movie_nights : [];
    for (const night of nights) {
      if (!night.scheduled_for || night.status === "completed" || night.status === "cancelled") continue;
      const scheduledAt = Date.parse(night.scheduled_for);
      if (!Number.isFinite(scheduledAt)) continue;
      if (scheduledAt > now) nextTransitionTime = Math.min(nextTransitionTime, scheduledAt);
      const archiveAt = scheduledAt + 12 * 60 * 60 * 1000;
      if (archiveAt > now) nextTransitionTime = Math.min(nextTransitionTime, archiveAt);
    }
  }

  if (!Number.isFinite(nextTransitionTime)) return;
  const delay = Math.min(Math.max(nextTransitionTime - now + 250, 1000), 2_147_000_000);
  movieNightArchiveTimer = window.setTimeout(() => {
    if (activeUserId === userId) void loadGroupsAndInvites(userId);
  }, delay);
}

function renderInvitations(invitations) {
  invitationsList.replaceChildren();
  if (!invitations.length) {
    invitationsStatus.textContent = "You have no pending group invitations.";
    return;
  }

  invitationsStatus.textContent = "Accept an invitation to join its group.";
  for (const invitation of invitations) {
    const group = relatedRow(invitation.groups);
    const card = document.createElement("article");
    card.className = "invitation-card";
    const heading = document.createElement("h3");
    heading.textContent = group?.name ?? "Group invitation";
    const sentDate = document.createElement("p");
    sentDate.textContent = `Invited ${formatViewingDate(invitation.created_at.slice(0, 10))}`;
    const actions = document.createElement("div");
    actions.className = "invitation-actions";
    const acceptButton = document.createElement("button");
    acceptButton.type = "button";
    acceptButton.textContent = "Accept";
    acceptButton.addEventListener("click", () => void respondToInvitation(invitation.id, "accepted"));
    const declineButton = document.createElement("button");
    declineButton.type = "button";
    declineButton.className = "secondary-button";
    declineButton.textContent = "Decline";
    declineButton.addEventListener("click", () => void respondToInvitation(invitation.id, "declined"));
    actions.append(acceptButton, declineButton);
    card.append(heading, sentDate, actions);
    invitationsList.append(card);
  }
}

async function loadGroupsAndInvites(userId) {
  const requestVersion = ++groupsLoadVersion;
  groupsStatus.textContent = "Loading your groups...";
  invitationsStatus.textContent = "Loading invitations...";

  try {
    const [groupsResult, invitationsResult] = await Promise.all([
      supabase
        .from("group_members")
        .select("group_id, role, joined_at, groups(id, name, created_by, movie_nights(id, group_id, title, scheduled_for, status, created_by, created_at, suggestions!suggestions_movie_night_id_fkey(id, movie_tmdb_id, suggested_by, created_at, movies(title, release_date, poster_path), votes(user_id, vote_value))))")
        .eq("user_id", userId)
        .order("joined_at", { ascending: true }),
      supabase
        .from("group_invites")
        .select("id, group_id, created_at, groups(id, name)")
        .eq("invited_user_id", userId)
        .eq("status", "pending")
        .order("created_at", { ascending: false }),
    ]);

    if (requestVersion !== groupsLoadVersion || activeUserId !== userId) return;
    if (groupsResult.error) {
      groupsStatus.textContent = `Could not load groups: ${groupsResult.error.message}`;
    } else {
      const memberships = groupsResult.data ?? [];
      renderGroups(memberships);
      scheduleMovieNightArchiveRefresh(memberships, userId);
    }
    if (invitationsResult.error) {
      invitationsStatus.textContent = `Could not load invitations: ${invitationsResult.error.message}`;
    } else {
      renderInvitations(invitationsResult.data ?? []);
    }
  } catch (error) {
    if (requestVersion === groupsLoadVersion && activeUserId === userId) {
      const message = error instanceof Error ? error.message : "network request failed";
      groupsStatus.textContent = `Could not load groups: ${message}`;
      invitationsStatus.textContent = `Could not load invitations: ${message}`;
    }
  }
}

async function respondToInvitation(invitationId, response) {
  const userId = activeUserId;
  const { error } = await supabase
    .from("group_invites")
    .update({ status: response })
    .eq("id", invitationId)
    .eq("status", "pending");

  if (error) {
    invitationsStatus.textContent = `Could not ${response} invitation: ${error.message}`;
    return;
  }

  invitationsStatus.textContent = response === "accepted" ? "You joined the group." : "Invitation declined.";
  if (userId === activeUserId) await loadGroupsAndInvites(userId);
}

async function loadMovieDetails(movieId) {
  const requestVersion = ++movieDetailVersion;
  const userId = activeUserId;
  activeDetailMovie = null;
  viewingForm.reset();
  watchedDateInput.max = localDateString();
  watchedDateInput.value = localDateString();
  viewingStatus.textContent = "";
  saveViewingButton.disabled = true;
  if (!movieDetailDialog.open) movieDetailDialog.showModal();
  movieDetailContent.textContent = "Loading movie details...";

  let data;
  let error;
  try {
    ({ data, error } = await supabase.functions.invoke("tmdb-search", {
      body: { action: "details", movieId },
    }));
  } catch (requestError) {
    if (requestVersion === movieDetailVersion && userId === activeUserId) {
      const message = requestError instanceof Error ? requestError.message : "network request failed";
      movieDetailContent.textContent = `Could not load movie details: ${message}`;
    }
    return;
  }

  if (requestVersion !== movieDetailVersion || userId !== activeUserId) return;
  if (error) {
    movieDetailContent.textContent = `Could not load movie details: ${error.message}`;
    return;
  }

  const movie = data?.movie;
  if (!movie) {
    movieDetailContent.textContent = "No movie details were returned.";
    return;
  }

  activeDetailMovie = movie;
  saveViewingButton.disabled = false;

  const layout = document.createElement("div");
  layout.className = "movie-detail-layout";
  layout.append(makePoster(movie.poster_path, movie.title, "w500"));

  const info = document.createElement("div");
  const title = document.createElement("h3");
  title.id = "movie-detail-heading";
  title.textContent = movie.title;
  const facts = document.createElement("p");
  facts.className = "field-help";
  const details = [movieYear(movie)];
  if (movie.runtime) details.push(`${movie.runtime} minutes`);
  if (typeof movie.vote_average === "number" && movie.vote_average > 0) {
    details.push(`TMDB rating ${movie.vote_average.toFixed(1)}/10`);
  }
  facts.textContent = details.join(" · ");

  const overview = document.createElement("p");
  overview.textContent = movie.overview || "No overview is available.";
  info.append(title, facts);
  if (movie.tagline) {
    const tagline = document.createElement("p");
    tagline.className = "movie-tagline";
    tagline.textContent = movie.tagline;
    info.append(tagline);
  }
  if (Array.isArray(movie.genres) && movie.genres.length) {
    const genres = document.createElement("p");
    genres.className = "field-help";
    genres.textContent = movie.genres.join(" · ");
    info.append(genres);
  }
  info.append(overview);
  layout.append(info);
  movieDetailContent.replaceChildren(layout);
}

async function updateAuthUi(session) {
  const loadVersion = ++profileLoadVersion;
  const user = session?.user ?? null;
  movieSearchVersion += 1;
  movieDetailVersion += 1;
  activeUserId = user?.id ?? null;

  loginForm.hidden = Boolean(user);
  profileSection.hidden = !user;
  pageTabs.hidden = !user;
  movieSearchButton.disabled = false;

  if (!user) {
    loginForm.reset();
    profileForm.reset();
    profilePreferencesLoadedFor = null;
    if (movieNightArchiveTimer !== null) window.clearTimeout(movieNightArchiveTimer);
    movieNightArchiveTimer = null;
    movieResults.replaceChildren();
    watchHistoryVersion += 1;
    groupsLoadVersion += 1;
    watchHistoryList.replaceChildren();
    watchHistoryStatus.textContent = "";
    groupsList.replaceChildren();
    invitationsList.replaceChildren();
    groupsStatus.textContent = "";
    invitationsStatus.textContent = "";
    if (movieDetailDialog.open) movieDetailDialog.close();
    activeDetailMovie = null;
    movieDetailContent.replaceChildren();
    defaultPageInput.value = "account";
    setActivePage("account");
    status.textContent = "You are signed out.";
    profileStatus.textContent = "";
    movieSearchStatus.textContent = "";
    return;
  }

  status.textContent = `Signed in as ${user.email ?? "your account"}.`;
  if (profilePreferencesLoadedFor !== user.id) setActivePage("account");
  watchedDateInput.max = localDateString();
  if (!watchedDateInput.value) watchedDateInput.value = localDateString();
  void loadWatchHistory(user.id);
  profileStatus.textContent = "Loading your profile…";
  displayNameInput.disabled = true;
  defaultPageInput.disabled = true;
  timeZoneInput.disabled = true;
  saveProfileButton.disabled = true;

  const { data, error } = await supabase
    .from("profiles")
    .select("display_name, default_page, time_zone")
    .eq("user_id", user.id)
    .maybeSingle();

  if (loadVersion !== profileLoadVersion || activeUserId !== user.id) return;

  displayNameInput.disabled = false;
  defaultPageInput.disabled = false;
  timeZoneInput.disabled = false;
  saveProfileButton.disabled = false;

  if (error) {
    profileStatus.textContent = `Could not load your profile: ${error.message}`;
    defaultPageInput.value = "account";
    activeTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    timeZoneInput.value = activeTimeZone;
    void loadGroupsAndInvites(user.id);
    if (profilePreferencesLoadedFor !== user.id) {
      setActivePage("account");
      profilePreferencesLoadedFor = user.id;
    }
    return;
  }

  displayNameInput.value = data?.display_name ?? "";
  const preferredPage = ["account", "movies", "groups"].includes(data?.default_page)
    ? data.default_page
    : "account";
  defaultPageInput.value = preferredPage;
  const preferredTimeZone = typeof data?.time_zone === "string" && isValidTimeZone(data.time_zone)
    ? data.time_zone
    : Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  ensureTimeZoneOption(preferredTimeZone);
  activeTimeZone = preferredTimeZone;
  timeZoneInput.value = preferredTimeZone;
  void loadGroupsAndInvites(user.id);
  if (profilePreferencesLoadedFor !== user.id) {
    setActivePage(preferredPage);
    profilePreferencesLoadedFor = user.id;
  }
  profileStatus.textContent = data?.display_name
    ? "Your profile is ready."
    : "Choose a display name to finish setting up your profile.";
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  sendLinkButton.disabled = true;
  status.textContent = "Sending sign-in link…";

  try {
    const { error } = await supabase.auth.signInWithOtp({
      email: emailInput.value.trim(),
      options: {
        emailRedirectTo: window.location.href.split(/[?#]/)[0],
      },
    });

    status.textContent = error
      ? `Could not send the link: ${error.message}`
      : "Check your email for the sign-in link.";
  } catch (error) {
    status.textContent = `Could not send the link: ${error.message ?? "network request failed"}`;
  } finally {
    sendLinkButton.disabled = false;
  }
});

createGroupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!activeUserId) {
    groupsStatus.textContent = "Sign in before creating a group.";
    return;
  }

  const name = groupNameInput.value.trim();
  if (name.length < 2 || name.length > 60) {
    groupsStatus.textContent = "Group names must be 2 to 60 characters.";
    return;
  }

  const userId = activeUserId;
  createGroupButton.disabled = true;
  groupsStatus.textContent = "Creating your group...";
  try {
    const { error } = await supabase.from("groups").insert({ name, created_by: userId });

    if (error) {
      groupsStatus.textContent = `Could not create group: ${error.message}`;
      return;
    }
    if (activeUserId !== userId) return;

    groupNameInput.value = "";
    groupsStatus.textContent = `Created ${name}. You are its owner.`;
    await loadGroupsAndInvites(userId);
  } catch (error) {
    if (activeUserId === userId) {
      const message = error instanceof Error ? error.message : "database request failed";
      groupsStatus.textContent = `Could not create group: ${message}`;
    }
  } finally {
    createGroupButton.disabled = false;
  }
});

profileForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!activeUserId) {
    profileStatus.textContent = "Sign in again before saving your profile.";
    return;
  }

  const displayName = displayNameInput.value.trim();
  if (displayName.length < 2 || displayName.length > 40) {
    profileStatus.textContent = "Your display name must be 2–40 characters.";
    return;
  }

  const timeZone = timeZoneInput.value.trim();
  if (!isValidTimeZone(timeZone)) {
    profileStatus.textContent = "Choose a valid time zone, such as America/Denver.";
    timeZoneInput.focus();
    return;
  }

  const userId = activeUserId;
  const defaultPage = ["account", "movies", "groups"].includes(defaultPageInput.value)
    ? defaultPageInput.value
    : "account";
  saveProfileButton.disabled = true;
  defaultPageInput.disabled = true;
  profileStatus.textContent = "Saving your account settings…";

  const { error } = await supabase
    .from("profiles")
    .upsert(
      { user_id: userId, display_name: displayName, default_page: defaultPage, time_zone: timeZone },
      { onConflict: "user_id" },
    );

  if (activeUserId !== userId) return;
  saveProfileButton.disabled = false;
  defaultPageInput.disabled = false;

  if (error?.code === "23505") {
    profileStatus.textContent = "That display name is already in use. Try another.";
  } else if (error) {
    profileStatus.textContent = `Could not save your account settings: ${error.message}`;
  } else {
    activeTimeZone = timeZone;
    profileStatus.textContent = "Account settings saved. Friends can find you by your display name.";
    await loadGroupsAndInvites(userId);
  }
});

viewingForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!activeUserId || !activeDetailMovie) {
    viewingStatus.textContent = "Open a movie's details while signed in before saving it.";
    return;
  }

  const userId = activeUserId;
  const movie = activeDetailMovie;
  const watchedAt = watchedDateInput.value;
  const today = localDateString();
  if (!watchedAt || watchedAt > today) {
    viewingStatus.textContent = "Choose today or an earlier date for a movie you watched.";
    return;
  }

  const ratingText = movieRatingInput.value.trim();
  const rating = ratingText === "" ? null : Number(ratingText);
  if (rating !== null && (!Number.isFinite(rating) || rating < 0 || rating > 10 || !Number.isInteger(rating * 2))) {
    viewingStatus.textContent = "Your rating must be from 0 to 10 in half-point steps.";
    return;
  }

  const reviewText = movieReviewInput.value.trim();
  saveViewingButton.disabled = true;
  viewingStatus.textContent = "Saving your viewing...";

  try {
    const { error: movieError } = await supabase.from("movies").upsert(
      {
        tmdb_id: movie.id,
        title: movie.title,
        release_date: movie.release_date || null,
        poster_path: movie.poster_path || null,
        overview: movie.overview || null,
      },
      { onConflict: "tmdb_id" },
    );

    if (movieError) throw movieError;
    if (activeUserId !== userId) return;

    const { error: viewingError } = await supabase.from("viewings").upsert(
      {
        user_id: userId,
        movie_tmdb_id: movie.id,
        watched_at: watchedAt,
        rating,
        review: reviewText || null,
      },
      { onConflict: "user_id,movie_tmdb_id,watched_at" },
    );

    if (viewingError) throw viewingError;
    if (activeUserId !== userId) return;

    viewingStatus.textContent = "Saved to your private watch history.";
    await loadWatchHistory(userId);
  } catch (error) {
    if (activeUserId === userId) {
      const message = error instanceof Error ? error.message : "database request failed";
      viewingStatus.textContent = `Could not save this viewing: ${message}`;
    }
  } finally {
    if (activeUserId === userId && activeDetailMovie === movie) {
      saveViewingButton.disabled = false;
    }
  }
});

for (const tabButton of pageTabButtons) {
  tabButton.addEventListener("click", () => setActivePage(tabButton.dataset.pageTab));
}

pageTabs.addEventListener("keydown", (event) => {
  const currentIndex = pageTabButtons.findIndex((button) => button.dataset.pageTab === activePage);
  let nextIndex = currentIndex;
  if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % pageTabButtons.length;
  else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + pageTabButtons.length) % pageTabButtons.length;
  else if (event.key === "Home") nextIndex = 0;
  else if (event.key === "End") nextIndex = pageTabButtons.length - 1;
  else return;

  event.preventDefault();
  const nextTab = pageTabButtons[nextIndex];
  nextTab.focus();
  setActivePage(nextTab.dataset.pageTab);
});

movieSearchForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const query = movieQueryInput.value.trim();
  if (query.length < 2 || query.length > 100) {
    movieSearchStatus.textContent = "Enter a movie title between 2 and 100 characters.";
    return;
  }

  const requestVersion = ++movieSearchVersion;
  const userId = activeUserId;
  movieSearchButton.disabled = true;
  movieSearchStatus.textContent = "Searching TMDB...";
  movieResults.replaceChildren();
  movieDetailVersion += 1;

  const { data, error } = await supabase.functions.invoke("tmdb-search", {
    body: { action: "search", query },
  });

  if (requestVersion !== movieSearchVersion || userId !== activeUserId) return;
  movieSearchButton.disabled = false;

  if (error) {
    movieSearchStatus.textContent = `Could not search movies: ${error.message}`;
    return;
  }

  const results = Array.isArray(data?.results) ? data.results : [];
  renderMovieResults(results);
  movieSearchStatus.textContent = results.length
    ? `Found ${results.length} movies.`
    : "No movies found. Try a different title.";
});

closeMovieDetailButton.addEventListener("click", () => {
  if (movieDetailDialog.open) movieDetailDialog.close();
});

movieDetailDialog.addEventListener("close", () => {
  movieDetailVersion += 1;
  activeDetailMovie = null;
  saveViewingButton.disabled = true;
  movieDetailContent.replaceChildren();
});

signOutButton.addEventListener("click", async () => {
  signOutButton.disabled = true;
  const { error } = await supabase.auth.signOut();
  signOutButton.disabled = false;
  if (error) status.textContent = `Could not sign out: ${error.message}`;
});

supabase.auth.onAuthStateChange((_event, updatedSession) => {
  // Let the auth callback finish before making another Supabase request.
  window.setTimeout(() => void updateAuthUi(updatedSession), 0);
});

try {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  await updateAuthUi(data.session);
} catch (error) {
  status.textContent = `Could not check your sign-in status: ${error.message ?? "network request failed"}`;
}
