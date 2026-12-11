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
const handleInput = document.querySelector("#handle");
const defaultPageInput = document.querySelector("#default-page");
const timeZoneInput = document.querySelector("#time-zone");
const allowMatureContentInput = document.querySelector("#allow-mature-content");
const profileStatus = document.querySelector("#profile-status");
const saveProfileButton = document.querySelector("#save-profile");
const signOutButton = document.querySelector("#sign-out");
const profilePicturePreview = document.querySelector("#profile-picture-preview");
const profilePictureFile = document.querySelector("#profile-picture-file");
const uploadProfilePictureButton = document.querySelector("#upload-profile-picture");
const profilePictureStatus = document.querySelector("#profile-picture-status");
const favoriteMovieQueryInput = document.querySelector("#favorite-movie-query");
const favoriteMovieSearchButton = document.querySelector("#favorite-movie-search-button");
const favoriteMovieStatus = document.querySelector("#favorite-movie-status");
const favoriteMovieResults = document.querySelector("#favorite-movie-results");
const favoriteMovieCurrent = document.querySelector("#favorite-movie-current");
const pageTabs = document.querySelector("#page-tabs");
const pageTabButtons = Array.from(document.querySelectorAll("[data-page-tab]"));
const pagePanels = Array.from(document.querySelectorAll("[role='tabpanel']"));
const movieSearchForm = document.querySelector("#movie-search-form");
const movieQueryInput = document.querySelector("#movie-query");
const movieSearchButton = document.querySelector("#movie-search-button");
const movieSearchStatus = document.querySelector("#movie-search-status");
const movieResults = document.querySelector("#movie-results");
const movieDetailDialog = document.querySelector("#movie-detail-dialog");
const movieDialogHeading = document.querySelector("#movie-dialog-heading");
const movieDetailContent = document.querySelector("#movie-detail-content");
const closeMovieDetailButton = document.querySelector("#close-movie-detail");
const leaderTransferDialog = document.querySelector("#leader-transfer-dialog");
const leaderTransferExplanation = document.querySelector("#leader-transfer-explanation");
const leaderTransferStatus = document.querySelector("#leader-transfer-status");
const confirmLeaderTransferButton = document.querySelector("#confirm-leader-transfer");
const cancelLeaderTransferButton = document.querySelector("#cancel-leader-transfer");
const viewingForm = document.querySelector("#viewing-form");
const viewingFormHeading = viewingForm.querySelector("h3");
const ratingEditorFields = document.querySelector("#rating-editor-fields");
const reviewEditorFields = document.querySelector("#review-editor-fields");
const watchedDateInput = document.querySelector("#watched-date");
const movieRatingInput = document.querySelector("#movie-rating");
const movieRatingStars = document.querySelector("#movie-rating-stars");
const movieRatingStarButtons = Array.from(document.querySelectorAll(".star-rating-button"));
const movieRatingValue = document.querySelector("#movie-rating-value");
const clearMovieRatingButton = document.querySelector("#clear-movie-rating");
const movieReviewInput = document.querySelector("#movie-review");
const saveViewingButton = document.querySelector("#save-viewing");
const viewingStatus = document.querySelector("#viewing-status");
const watchHistoryStatus = document.querySelector("#watch-history-status");
const watchHistoryList = document.querySelector("#watch-history-list");
const watchHistorySearchForm = document.querySelector("#watch-history-search-form");
const watchHistorySearchInput = document.querySelector("#watch-history-search");
const watchHistoryPagination = document.querySelector("#watch-history-pagination");
const watchHistoryPreviousButton = document.querySelector("#watch-history-previous");
const watchHistoryNextButton = document.querySelector("#watch-history-next");
const watchHistoryPageLabel = document.querySelector("#watch-history-page-label");
const createGroupForm = document.querySelector("#create-group-form");
const groupNameInput = document.querySelector("#group-name");
const createGroupButton = document.querySelector("#create-group-button");
const groupsStatus = document.querySelector("#groups-status");
const groupsList = document.querySelector("#groups-list");
const groupSelector = document.querySelector("#group-selector");
const groupInviteArea = document.querySelector("#group-invite-area");
const invitationsStatus = document.querySelector("#invitations-status");
const invitationsList = document.querySelector("#invitations-list");
const profileViewerDialog = document.querySelector("#profile-viewer-dialog");
const closeProfileViewerButton = document.querySelector("#close-profile-viewer");
const profileViewerHeading = document.querySelector("#profile-viewer-heading");
const profileViewerSummary = document.querySelector("#profile-viewer-summary");
const profileReviewSearchForm = document.querySelector("#profile-review-search-form");
const profileReviewSearchInput = document.querySelector("#profile-review-search");
const profileViewerStatus = document.querySelector("#profile-viewer-status");
const profileViewerReviewList = document.querySelector("#profile-viewer-review-list");
const profileViewerPagination = document.querySelector("#profile-viewer-pagination");
const profileViewerPreviousButton = document.querySelector("#profile-viewer-previous");
const profileViewerNextButton = document.querySelector("#profile-viewer-next");
const profileViewerPageLabel = document.querySelector("#profile-viewer-page-label");
const groupReviewsDialog = document.querySelector("#group-reviews-dialog");
const closeGroupReviewsButton = document.querySelector("#close-group-reviews");
const groupReviewsHeading = document.querySelector("#group-reviews-heading");
const groupReviewsStatus = document.querySelector("#group-reviews-status");
const groupReviewsList = document.querySelector("#group-reviews-list");
const movieNightAttendeesDialog = document.querySelector("#movie-night-attendees-dialog");
const closeMovieNightAttendeesButton = document.querySelector("#close-movie-night-attendees");
const movieNightAttendeesHeading = document.querySelector("#movie-night-attendees-heading");
const movieNightAttendeesStatus = document.querySelector("#movie-night-attendees-status");
const movieNightAttendeesList = document.querySelector("#movie-night-attendees-list");
const scheduleMovieNightDialog = document.querySelector("#schedule-movie-night-dialog");
const scheduleMovieNightHeading = document.querySelector("#schedule-movie-night-heading");
const scheduleMovieNightForm = document.querySelector("#schedule-movie-night-form");
const scheduleMovieNightName = document.querySelector("#schedule-movie-night-name");
const scheduleMovieNightTime = document.querySelector("#schedule-movie-night-time");
const scheduleMovieNightTimeZone = document.querySelector("#schedule-movie-night-time-zone");
const scheduleMovieNightLocationFields = document.querySelector("#schedule-movie-night-location-fields");
const scheduleMovieNightLimitFields = document.querySelector("#schedule-movie-night-limit-fields");
const scheduleMovieNightStatus = document.querySelector("#schedule-movie-night-status");
const submitScheduleMovieNightButton = document.querySelector("#submit-schedule-movie-night");
const closeScheduleMovieNightButton = document.querySelector("#close-schedule-movie-night");
const cancelScheduleMovieNightButton = document.querySelector("#cancel-schedule-movie-night");
let scheduleMovieNightLocation = null;
let scheduleMovieNightLimit = null;

let activeUserId = null;
let profileLoadVersion = 0;
let movieSearchVersion = 0;
let movieDetailVersion = 0;
let watchHistoryVersion = 0;
let groupsLoadVersion = 0;
let activeDetailMovie = null;
let activeEditingViewingId = null;
let activeMovieFromHistory = false;
let activePage = "account";
let profilePreferencesLoadedFor = null;
let activeTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
let activeDisplayName = null;
let activeHandle = null;
let selectedGroupId = null;
let movieNightArchiveTimer = null;
let groupChatSubscription = null;
let groupChatLoadVersion = 0;
let pendingLeadershipTransfer = null;
let activeFavoriteMovie = null;
let activeAvatarPath = null;
let activeAllowMatureContent = false;
let selectedMovieRating = null;
let watchHistoryPage = 0;
let watchHistoryQuery = "";
let watchHistoryTotal = 0;
let profileViewerUserId = null;
let profileViewerPage = 0;
let profileViewerQuery = "";
let profileViewerRequestVersion = 0;
let favoriteSearchVersion = 0;
let profileDetailsLoadVersion = 0;
let groupReviewsRequestVersion = 0;
const expandedMovieNightIds = new Set();
const movieNightSectionStates = new Map();
const groupViewStates = new Map();
const avatarUrlCache = new Map();
const movieNightsPerPage = 10;

function movieIsAllowedByProfile(movie) {
  if (activeAllowMatureContent) return true;
  const certification = String(movie?.certification ?? "NR").trim().toUpperCase();
  return ["G", "PG", "PG-13"].includes(certification);
}

function filteredMoviesForProfile(movies) {
  return movies.filter(movieIsAllowedByProfile);
}

async function refreshCachedMovieMetadata(movies) {
  const knownRatings = movies.filter((movie) =>
    Number.isSafeInteger(movie?.id)
    && typeof movie.title === "string"
    && typeof movie.certification === "string"
    && movie.certification.trim()
    && movie.certification.trim().toLowerCase() !== "unknown");
  const uniqueById = new Map(knownRatings.map((movie) => [movie.id, movie]));
  if (!uniqueById.size) return null;

  try {
    const movieIds = [...uniqueById.keys()];
    const { data: savedMovies, error: lookupError } = await supabase
      .from("movies")
      .select("tmdb_id")
      .in("tmdb_id", movieIds);
    if (lookupError) return lookupError.message;
    const savedMovieIds = new Set((savedMovies ?? []).map((movie) => Number(movie.tmdb_id)));
    const updates = [...uniqueById.values()]
      .filter((movie) => savedMovieIds.has(Number(movie.id)))
      .map((movie) => ({
        tmdb_id: movie.id,
        title: movie.title,
        release_date: movie.release_date || null,
        poster_path: movie.poster_path || null,
        overview: movie.overview || null,
        certification: movie.certification.trim(),
      }));
    if (!updates.length) return null;

    const { error: updateError } = await supabase.from("movies").upsert(updates, { onConflict: "tmdb_id" });
    return updateError?.message ?? null;
  } catch (error) {
    return error instanceof Error ? error.message : "database request failed";
  }
}

function refreshVisibleSuggestionPosters(movies) {
  const moviesById = new Map(movies.map((movie) => [String(movie.id), movie]));
  for (const card of document.querySelectorAll(".suggestion-card[data-movie-id]")) {
    const movie = moviesById.get(card.dataset.movieId);
    const hiddenPoster = card.querySelector(".suggestion-poster-hidden");
    if (!movie || !hiddenPoster || !movieIsAllowedByProfile(movie)) continue;
    hiddenPoster.replaceWith(makeSuggestionMovieButton(
      movie,
      makePoster(movie.poster_path, movie.title),
      "suggestion-poster-button",
    ));
    const title = card.querySelector(".suggestion-title");
    if (title && !title.querySelector(".suggestion-movie-details-button")) {
      title.replaceChildren(makeSuggestionMovieButton(movie, movie.title));
    }
    card.querySelector(".poster-hidden-note")?.remove();
  }
}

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

function formatDateTimeLocalInTimeZone(isoDate, timeZone = activeTimeZone) {
  if (!isoDate || !isValidTimeZone(timeZone)) return "";
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(new Date(isoDate))
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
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
  if (activePage !== "groups") stopGroupChatSubscription();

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

function makeSuggestionMovieButton(movie, content, className = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = ["suggestion-movie-details-button", className].filter(Boolean).join(" ");
  button.setAttribute("aria-label", `View details for ${movie.title}`);
  button.append(content instanceof Node ? content : document.createTextNode(content));
  button.addEventListener("click", () => {
    const movieId = Number(movie.tmdb_id ?? movie.id);
    if (Number.isSafeInteger(movieId)) void loadMovieDetails(movieId);
  });
  return button;
}

function movieYear(movie) {
  return typeof movie.release_date === "string" && movie.release_date.length >= 4
    ? movie.release_date.slice(0, 4)
    : "Release year unknown";
}

function formatStarRating(value) {
  if (value === null || value === undefined || value === "") return "Not rated";
  const rating = Number(value);
  if (!Number.isFinite(rating) || rating < 0 || rating > 5) return "Not rated";
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  return `${"★".repeat(fullStars)}${hasHalfStar ? "½" : ""}${"☆".repeat(emptyStars)}`;
}

function ratingText(value) {
  if (value === null || value === undefined) return "Not rated";
  return `${value} out of 5 stars`;
}

function renderMovieRating(value, isPreview = false) {
  movieRatingStarButtons.forEach((button, index) => {
    const star = button.querySelector(".star-rating-star");
    star.classList.toggle("is-full", value !== null && value >= index + 1);
    star.classList.toggle("is-half", value !== null && value > index && value < index + 1);
    button.setAttribute("aria-pressed", String(selectedMovieRating !== null && Math.ceil(selectedMovieRating) - 1 === index));
  });
  movieRatingValue.textContent = isPreview && value !== null
    ? `Preview: ${ratingText(value)}`
    : ratingText(value);
}

function commitMovieRating(value) {
  selectedMovieRating = value === null ? null : Math.max(0, Math.min(5, Math.round(value * 2) / 2));
  movieRatingInput.value = selectedMovieRating === null ? "" : String(selectedMovieRating);
  renderMovieRating(selectedMovieRating);
}

function ratingFromPointer(button, event) {
  const starIndex = Number(button.dataset.starIndex);
  const bounds = button.querySelector(".star-rating-star").getBoundingClientRect();
  const pointerOffset = event.clientX - bounds.left;
  return starIndex + (pointerOffset < bounds.width / 2 ? 0.5 : 1);
}

for (const starButton of movieRatingStarButtons) {
  starButton.addEventListener("pointermove", (event) => {
    renderMovieRating(ratingFromPointer(starButton, event), true);
  });
  starButton.addEventListener("click", (event) => {
    const value = event.detail === 0
      ? Number(starButton.dataset.starIndex) + 1
      : ratingFromPointer(starButton, event);
    commitMovieRating(value);
  });
  starButton.addEventListener("keydown", (event) => {
    let nextValue = selectedMovieRating ?? 0;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") nextValue = Math.max(0, nextValue - 0.5);
    else if (event.key === "ArrowRight" || event.key === "ArrowUp") nextValue = Math.min(5, nextValue + 0.5);
    else if (event.key === "Home") nextValue = 0;
    else if (event.key === "End") nextValue = 5;
    else return;
    event.preventDefault();
    commitMovieRating(nextValue);
  });
}

movieRatingStars.addEventListener("pointerleave", () => renderMovieRating(selectedMovieRating));
clearMovieRatingButton.addEventListener("click", () => commitMovieRating(null));

function initialsForName(name) {
  const parts = String(name || "Movie Night member").trim().split(/\s+/).filter(Boolean);
  return (parts.length > 1 ? `${parts[0][0]}${parts[parts.length - 1][0]}` : parts[0]?.slice(0, 2) || "MN").toUpperCase();
}

function makeAvatar(displayName, avatarPath, className = "profile-avatar") {
  const avatar = document.createElement("div");
  avatar.className = className;
  avatar.setAttribute("aria-label", `${displayName || "Member"} profile picture`);
  avatar.textContent = initialsForName(displayName);
  if (avatarPath) {
    avatar.dataset.avatarPath = avatarPath;
    void attachAvatarImage(avatar, avatarPath, displayName);
  }
  return avatar;
}

async function attachAvatarImage(avatarElement, avatarPath, displayName) {
  let signedUrl = avatarUrlCache.get(avatarPath);
  if (!signedUrl || signedUrl.expiresAt < Date.now()) {
    const { data, error } = await supabase.storage
      .from("profile-pictures")
      .createSignedUrl(avatarPath, 3600);
    if (error || !data?.signedUrl) return;
    signedUrl = { url: data.signedUrl, expiresAt: Date.now() + 50 * 60 * 1000 };
    avatarUrlCache.set(avatarPath, signedUrl);
  }

  // Avatar nodes are often assembled off-DOM before a chat/profile rerender.
  // Cached signed URLs resolve synchronously, so don't require isConnected here.
  if (avatarElement.dataset.avatarPath !== avatarPath) return;
  const image = document.createElement("img");
  image.src = signedUrl.url;
  image.alt = `${displayName || "Member"} profile picture`;
  image.addEventListener("error", () => {
    if (avatarElement.dataset.avatarPath === avatarPath) avatarElement.textContent = initialsForName(displayName);
  });
  avatarElement.replaceChildren(image);
}

async function loadSharedGroupContext(targetUserId = null) {
  const userId = activeUserId;
  if (!userId) return { groupNames: new Map(), groupsByUser: new Map() };

  const { data: ownGroups, error: ownGroupsError } = await supabase
    .from("group_members")
    .select("group_id, groups(id, name)")
    .eq("user_id", userId);
  if (ownGroupsError) throw ownGroupsError;

  const ownGroupRows = ownGroups ?? [];
  const groupIds = ownGroupRows.map((membership) => membership.group_id);
  const groupNames = new Map(ownGroupRows.map((membership) => {
    const group = relatedRow(membership.groups);
    return [membership.group_id, group?.name ?? "Shared group"];
  }));
  if (!groupIds.length) return { groupNames, groupsByUser: new Map() };

  let memberQuery = supabase
    .from("group_members")
    .select("group_id, user_id")
    .in("group_id", groupIds);
  if (targetUserId) memberQuery = memberQuery.eq("user_id", targetUserId);
  const { data: memberRows, error: memberError } = await memberQuery;
  if (memberError) throw memberError;

  const groupsByUser = new Map();
  for (const member of memberRows ?? []) {
    if (!groupsByUser.has(member.user_id)) groupsByUser.set(member.user_id, []);
    const sharedNames = groupsByUser.get(member.user_id);
    const groupName = groupNames.get(member.group_id);
    if (groupName) sharedNames.push(groupName);
  }
  return { groupNames, groupsByUser };
}

function createGroupReviewsButton(movieId, movieTitle) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "secondary-button group-reviews-button";
  button.textContent = "See what your group thinks";
  button.addEventListener("click", () => void openGroupReviews(movieId, movieTitle));
  return button;
}

async function addGroupReviewsButtons(movieIds, targetMap) {
  const userId = activeUserId;
  const uniqueMovieIds = [...new Set(movieIds.filter((id) => Number.isFinite(Number(id))).map(Number))];
  if (!userId || !uniqueMovieIds.length) return;

  const { data, error } = await supabase
    .from("viewings")
    .select("movie_tmdb_id")
    .in("movie_tmdb_id", uniqueMovieIds)
    .neq("user_id", userId)
    .not("review", "is", null);
  if (error || activeUserId !== userId) return;

  const moviesWithReviews = new Set((data ?? []).map((entry) => Number(entry.movie_tmdb_id)));
  for (const movieId of moviesWithReviews) {
    const targets = targetMap.get(movieId) ?? [];
    for (const { container, title } of targets) {
      if (!container.isConnected || container.querySelector(".group-reviews-button")) continue;
      container.append(createGroupReviewsButton(movieId, title));
    }
  }
}

function renderMovieResults(movies) {
  movieResults.replaceChildren();
  const groupReviewTargets = new Map();

  for (const movie of movies) {
    const card = document.createElement("article");
    card.className = "movie-result";
    card.dataset.movieId = String(movie.id);
    card.append(makePoster(movie.poster_path, movie.title));

    const info = document.createElement("div");
    info.className = "movie-result-info";
    const title = document.createElement("h3");
    title.textContent = movie.title;
    const year = document.createElement("p");
    year.className = "field-help";
    year.textContent = `${movieYear(movie)} · ${movie.certification || "Unknown"}`;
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
    groupReviewTargets.set(Number(movie.id), [{ container: info, title: movie.title }]);
  }
  void addGroupReviewsButtons(movies.map((movie) => movie.id), groupReviewTargets);
}

function startNewViewingFromHistory() {
  activeEditingViewingId = null;
  viewingForm.reset();
  commitMovieRating(null);
  watchedDateInput.max = localDateString();
  watchedDateInput.value = localDateString();
  movieReviewInput.value = "";
  ratingEditorFields.hidden = true;
  reviewEditorFields.hidden = true;
  viewingFormHeading.textContent = "Add another watch date";
  saveViewingButton.textContent = "Add watch date";
  viewingStatus.textContent = "";
  viewingForm.hidden = false;
  watchedDateInput.focus();
}

function editWatchHistoryViewing(entry) {
  activeEditingViewingId = entry.id;
  viewingForm.reset();
  watchedDateInput.max = localDateString();
  watchedDateInput.value = entry.watched_at;
  commitMovieRating(entry.rating === null ? null : Number(entry.rating));
  movieReviewInput.value = entry.review ?? "";
  ratingEditorFields.hidden = false;
  reviewEditorFields.hidden = false;
  viewingFormHeading.textContent = `Edit viewing from ${formatViewingDate(entry.watched_at)}`;
  saveViewingButton.textContent = "Save changes";
  viewingStatus.textContent = "";
  viewingForm.hidden = false;
  watchedDateInput.focus();
}

function openWatchHistoryMovie(movie, viewings) {
  movieDetailVersion += 1;
  activeDetailMovie = {
    id: movie.tmdb_id,
    title: movie.title,
    release_date: movie.release_date,
    poster_path: movie.poster_path,
    certification: movie.certification,
  };
  activeMovieFromHistory = true;
  activeEditingViewingId = null;
  viewingForm.reset();
  commitMovieRating(null);
  ratingEditorFields.hidden = true;
  reviewEditorFields.hidden = true;
  watchedDateInput.max = localDateString();
  watchedDateInput.value = localDateString();
  viewingForm.hidden = true;
  viewingFormHeading.textContent = "Add another watch date";
  saveViewingButton.textContent = "Add watch date";
  viewingStatus.textContent = "";
  movieDialogHeading.textContent = "Your viewings";

  const layout = document.createElement("div");
  layout.className = "movie-detail-layout";
  layout.append(makePoster(movie.poster_path, movie.title, "w500"));
  const info = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = movie.title;
  const facts = document.createElement("p");
  facts.className = "field-help";
  facts.textContent = movieYear(movie);
  info.append(title, facts);
  layout.append(info);

  const historyHeading = document.createElement("h3");
  historyHeading.className = "viewing-history-heading";
  historyHeading.textContent = "Your watch dates";
  const viewingList = document.createElement("div");
  viewingList.className = "viewing-history-list";
  for (const entry of viewings) {
    const viewingCard = document.createElement("article");
    viewingCard.className = "viewing-history-card";
    const dateAndRating = document.createElement("p");
    dateAndRating.className = "watch-history-meta";
    dateAndRating.textContent = `${formatViewingDate(entry.watched_at)} Â· ${formatStarRating(entry.rating)}`;
    viewingCard.append(dateAndRating);
    const review = document.createElement("p");
    review.className = "watch-history-review";
    review.textContent = entry.review || "No written review for this viewing.";
    viewingCard.append(review);
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "secondary-button viewing-history-edit-button";
    editButton.textContent = "Edit rating or review";
    editButton.addEventListener("click", () => editWatchHistoryViewing(entry));
    viewingCard.append(editButton);
    viewingList.append(viewingCard);
  }

  const addViewingButton = document.createElement("button");
  addViewingButton.type = "button";
  addViewingButton.className = "viewing-history-add-button";
  addViewingButton.textContent = "Log another viewing";
  addViewingButton.addEventListener("click", startNewViewingFromHistory);
  movieDetailContent.replaceChildren(layout, historyHeading, viewingList, addViewingButton);
  if (!movieDetailDialog.open) movieDetailDialog.showModal();
}

function renderWatchHistory(movieGroups) {
  watchHistoryList.replaceChildren();
  const targets = new Map();

  for (const movieGroup of movieGroups) {
    const { movie, viewings } = movieGroup;
    const latestViewing = viewings[0];
    const entry = latestViewing;
    if (!movie || !latestViewing) continue;

    const card = document.createElement("article");
    card.className = "watch-history-entry";
    card.append(makePoster(movie.poster_path, movie.title));

    const info = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = movie.title;
    const meta = document.createElement("p");
    meta.className = "watch-history-meta";
    const latestRatedViewing = viewings.find((viewing) => viewing.rating !== null);
    const ratingText = formatStarRating(latestRatedViewing?.rating ?? null);
    meta.textContent = `${formatViewingDate(entry.watched_at)} · ${ratingText}`;
    info.append(title, meta);
    const viewingCount = document.createElement("p");
    viewingCount.className = "field-help";
    viewingCount.textContent = `${viewings.length} viewing date${viewings.length === 1 ? "" : "s"}`;
    info.append(viewingCount);
    if (latestRatedViewing && latestRatedViewing !== latestViewing) {
      const ratingDate = document.createElement("p");
      ratingDate.className = "field-help";
      ratingDate.textContent = `Most recent rating is from ${formatViewingDate(latestRatedViewing.watched_at)}.`;
      info.append(ratingDate);
    }

    const latestReviewedViewing = viewings.find((viewing) => Boolean(viewing.review));
    if (latestReviewedViewing) {
      if (latestReviewedViewing !== latestViewing) {
        const reviewDate = document.createElement("p");
        reviewDate.className = "field-help";
        reviewDate.textContent = `Review from ${formatViewingDate(latestReviewedViewing.watched_at)}:`;
        info.append(reviewDate);
      }
      const review = document.createElement("p");
      review.className = "watch-history-review";
      review.textContent = latestReviewedViewing.review;
      info.append(review);
    }

    const manageButton = document.createElement("button");
    manageButton.type = "button";
    manageButton.className = "watch-history-manage-button secondary-button";
    manageButton.textContent = "View dates and edit";
    manageButton.addEventListener("click", () => openWatchHistoryMovie(movie, viewings));
    info.append(manageButton);

    card.append(info);
    watchHistoryList.append(card);
    targets.set(Number(movie.tmdb_id), [{ container: info, title: movie.title }]);
  }
  void addGroupReviewsButtons(movieGroups.map((movieGroup) => movieGroup.movie?.tmdb_id), targets);
}

async function loadWatchHistory(userId) {
  const requestVersion = ++watchHistoryVersion;
  watchHistoryStatus.textContent = "Loading your watch history...";

  let data;
  let error;
  try {
    let query = supabase
      .from("viewings")
      .select("id, movie_tmdb_id, watched_at, rating, review, created_at, movies!inner(tmdb_id, title, release_date, poster_path, certification)")
      .eq("user_id", userId)
      .order("watched_at", { ascending: false })
      .order("created_at", { ascending: false });
    if (watchHistoryQuery) query = query.ilike("movies.title", `%${watchHistoryQuery}%`);
    ({ data, error } = await query);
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
  const grouped = new Map();
  for (const entry of entries) {
    const movie = relatedRow(entry.movies);
    if (!movie) continue;
    const movieId = Number(movie.tmdb_id ?? entry.movie_tmdb_id);
    if (!grouped.has(movieId)) grouped.set(movieId, { movie, viewings: [] });
    grouped.get(movieId).viewings.push(entry);
  }
  const movieGroups = [...grouped.values()];
  for (const movieGroup of movieGroups) {
    movieGroup.viewings.sort((first, second) =>
      Date.parse(second.watched_at) - Date.parse(first.watched_at)
      || Date.parse(second.created_at ?? "") - Date.parse(first.created_at ?? ""));
  }
  movieGroups.sort((first, second) => Date.parse(second.viewings[0]?.watched_at) - Date.parse(first.viewings[0]?.watched_at));
  const pageCount = Math.max(1, Math.ceil(movieGroups.length / movieNightsPerPage));
  watchHistoryPage = Math.min(watchHistoryPage, pageCount - 1);
  watchHistoryTotal = movieGroups.length;
  const pageStart = watchHistoryPage * movieNightsPerPage;
  renderWatchHistory(movieGroups.slice(pageStart, pageStart + movieNightsPerPage));
  watchHistoryStatus.textContent = watchHistoryTotal
    ? `${watchHistoryTotal} movie${watchHistoryTotal === 1 ? "" : "s"}${watchHistoryQuery ? " match your search." : " in your history."}`
    : watchHistoryQuery ? "No watched movies match your search." : "Your watch history is empty. Open a movie's details to log one.";
  watchHistoryPagination.hidden = watchHistoryTotal <= movieNightsPerPage;
  watchHistoryPageLabel.textContent = `Page ${watchHistoryPage + 1} of ${pageCount}`;
  watchHistoryPreviousButton.disabled = watchHistoryPage <= 0;
  watchHistoryNextButton.disabled = watchHistoryPage + 1 >= pageCount;
}

function appendSharedGroupLabels(container, groupNames) {
  if (!groupNames?.length) return;
  const wrapper = document.createElement("div");
  wrapper.className = "shared-group-labels";
  const label = document.createElement("span");
  label.className = "field-help";
  label.textContent = groupNames.length === 1 ? "Shared in:" : "Shared in these groups:";
  wrapper.append(label);
  for (const name of groupNames) {
    const badge = document.createElement("span");
    badge.className = "shared-group-badge";
    badge.textContent = name;
    wrapper.append(badge);
  }
  container.append(wrapper);
}

function renderViewingReviewCard(entry, options = {}) {
  const movie = relatedRow(entry.movies);
  if (!movie) return null;
  const card = document.createElement("article");
  card.className = "watch-history-entry profile-review-entry";
  card.append(makePoster(movie.poster_path, movie.title));

  const info = document.createElement("div");
  info.className = "watch-history-entry-info";
  const title = document.createElement("h3");
  title.textContent = movie.title;
  const meta = document.createElement("p");
  meta.className = "watch-history-meta";
  const rating = formatStarRating(entry.rating);
  const watched = formatViewingDate(entry.watched_at);
  meta.textContent = `${watched} · ${rating}`;
  info.append(title, meta);

  if (options.author) {
    const author = relatedRow(entry.profiles) ?? options.author;
    const authorLine = document.createElement("p");
    authorLine.className = "review-author-line";
    authorLine.textContent = `${author.display_name || "Movie Night member"} (@${author.handle || "member"})`;
    info.append(authorLine);
  }

  if (entry.review) {
    const review = document.createElement("p");
    review.className = "watch-history-review";
    review.textContent = entry.review;
    info.append(review);
  } else {
    const noReview = document.createElement("p");
    noReview.className = "field-help no-written-review";
    noReview.textContent = "No written review.";
    info.append(noReview);
  }
  if (entry.review) appendSharedGroupLabels(info, options.groupNames ?? []);
  card.append(info);
  return card;
}

async function openGroupReviews(movieId, movieTitle) {
  const userId = activeUserId;
  if (!userId) return;
  const requestVersion = ++groupReviewsRequestVersion;
  groupReviewsHeading.textContent = `What your groups think about ${movieTitle}`;
  groupReviewsStatus.textContent = "Loading group reviews...";
  groupReviewsList.replaceChildren();
  if (!groupReviewsDialog.open) groupReviewsDialog.showModal();

  try {
    const [context, reviewsResult] = await Promise.all([
      loadSharedGroupContext(),
      supabase
        .from("viewings")
        .select("id, user_id, watched_at, rating, review, movies(tmdb_id, title, release_date, poster_path)")
        .eq("movie_tmdb_id", movieId)
        .neq("user_id", userId)
        .not("review", "is", null)
        .order("watched_at", { ascending: false }),
    ]);
    if (requestVersion !== groupReviewsRequestVersion || activeUserId !== userId || !groupReviewsDialog.open) return;
    if (reviewsResult.error) throw reviewsResult.error;
    const reviews = reviewsResult.data ?? [];
    if (!reviews.length) {
      groupReviewsStatus.textContent = "No one in your shared groups has reviewed this movie yet.";
      return;
    }

    const authorIds = [...new Set(reviews.map((entry) => entry.user_id))];
    const { data: profiles, error: profilesError } = await supabase
      .from("profiles")
      .select("user_id, display_name, handle")
      .in("user_id", authorIds);
    if (profilesError) throw profilesError;
    const profilesByUser = new Map((profiles ?? []).map((profile) => [profile.user_id, profile]));

    for (const entry of reviews) {
      const groupNames = context.groupsByUser.get(entry.user_id) ?? [];
      const card = renderViewingReviewCard(entry, {
        author: profilesByUser.get(entry.user_id),
        groupNames,
      });
      if (card) groupReviewsList.append(card);
    }
    groupReviewsStatus.textContent = `${reviews.length} review${reviews.length === 1 ? "" : "s"} from your shared groups.`;
  } catch (error) {
    if (requestVersion === groupReviewsRequestVersion && activeUserId === userId) {
      const message = error instanceof Error ? error.message : "database request failed";
      groupReviewsStatus.textContent = `Could not load group reviews: ${message}`;
    }
  }
}

function setAvatarElement(element, displayName, avatarPath) {
  element.setAttribute("aria-label", `${displayName || "Member"} profile picture`);
  element.textContent = initialsForName(displayName);
  if (avatarPath) {
    element.dataset.avatarPath = avatarPath;
    void attachAvatarImage(element, avatarPath, displayName);
  } else {
    delete element.dataset.avatarPath;
  }
}

function renderFavoriteMovieSummary(movie, container = favoriteMovieCurrent) {
  container.replaceChildren();
  if (!movie) {
    container.textContent = "No favorite movie selected.";
    return;
  }
  const poster = makePoster(movie.poster_path, movie.title, "w185");
  poster.classList.add("favorite-movie-poster");
  const title = document.createElement("span");
  title.textContent = `Favorite movie: ${movie.title}${movie.release_date ? ` (${movie.release_date.slice(0, 4)})` : ""}`;
  container.append(poster, title);
}

async function loadOwnProfileDetails(userId) {
  const requestVersion = ++profileDetailsLoadVersion;
  let data;
  let preferences;
  let error;
  try {
    const [detailsResult, preferencesResult] = await Promise.all([
      supabase
        .from("profile_details")
        .select("user_id, avatar_path, favorite_movie_tmdb_id, movies!profile_details_favorite_movie_tmdb_id_fkey(tmdb_id, title, release_date, poster_path, certification)")
        .eq("user_id", userId)
        .maybeSingle(),
      supabase
        .from("user_preferences")
        .select("allow_mature_content")
        .eq("user_id", userId)
        .maybeSingle(),
    ]);
    data = detailsResult.data;
    preferences = preferencesResult.data;
    error = detailsResult.error ?? preferencesResult.error;
  } catch (requestError) {
    if (requestVersion === profileDetailsLoadVersion && activeUserId === userId) {
      const message = requestError instanceof Error ? requestError.message : "network request failed";
      profilePictureStatus.textContent = `Could not load profile extras: ${message}`;
    }
    return;
  }
  if (requestVersion !== profileDetailsLoadVersion || activeUserId !== userId) return;
  if (error) {
    profilePictureStatus.textContent = `Could not load profile extras: ${error.message}`;
    return;
  }

  const details = data ?? {};
  activeFavoriteMovie = relatedRow(details.movies) ?? null;
  activeAvatarPath = details.avatar_path ?? null;
  activeAllowMatureContent = preferences?.allow_mature_content === true;
  allowMatureContentInput.checked = activeAllowMatureContent;
  setAvatarElement(profilePicturePreview, activeDisplayName, details.avatar_path);
  renderFavoriteMovieSummary(activeFavoriteMovie);
  if (userId === activeUserId) void loadGroupsAndInvites(userId);
}

async function chooseFavoriteMovie(movie) {
  const userId = activeUserId;
  if (!userId) return;
  if (!movieIsAllowedByProfile(movie)) {
    favoriteMovieStatus.textContent = "This title is outside your content settings. Update your account settings to include it.";
    return;
  }
  favoriteMovieSearchButton.disabled = true;
  favoriteMovieStatus.textContent = `Saving ${movie.title} as your favorite...`;
  try {
    const { error: movieError } = await supabase.from("movies").upsert({
      tmdb_id: movie.id,
      title: movie.title,
      release_date: movie.release_date || null,
      poster_path: movie.poster_path || null,
      overview: movie.overview || null,
      certification: movie.certification || "Unknown",
    }, { onConflict: "tmdb_id" });
    if (movieError) throw movieError;
    const { error } = await supabase.from("profile_details").upsert({
      user_id: userId,
      favorite_movie_tmdb_id: movie.id,
    }, { onConflict: "user_id" });
    if (error) throw error;
    if (activeUserId !== userId) return;
    activeFavoriteMovie = {
      tmdb_id: movie.id,
      title: movie.title,
      release_date: movie.release_date || null,
      poster_path: movie.poster_path || null,
      certification: movie.certification || "Unknown",
    };
    renderFavoriteMovieSummary(activeFavoriteMovie);
    favoriteMovieResults.replaceChildren();
    favoriteMovieStatus.textContent = "Favorite movie saved.";
  } catch (error) {
    if (activeUserId === userId) {
      const message = error instanceof Error ? error.message : "database request failed";
      favoriteMovieStatus.textContent = `Could not save your favorite movie: ${message}`;
    }
  } finally {
    if (activeUserId === userId) favoriteMovieSearchButton.disabled = false;
  }
}

async function uploadProfilePicture() {
  const userId = activeUserId;
  const file = profilePictureFile.files?.[0];
  if (!userId || !file) {
    profilePictureStatus.textContent = "Choose a picture file first.";
    return;
  }
  const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
  if (!allowedTypes.has(file.type) || file.size > 5 * 1024 * 1024) {
    profilePictureStatus.textContent = "Choose a JPG, PNG, or WebP image under 5 MB.";
    return;
  }

  const extensionByType = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
  const uniqueName = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const path = `${userId}/${uniqueName}.${extensionByType[file.type]}`;
  const buttonWasDisabled = uploadProfilePictureButton.disabled;
  uploadProfilePictureButton.disabled = true;
  profilePictureStatus.textContent = "Uploading profile picture...";
  try {
    const { error: uploadError } = await supabase.storage
      .from("profile-pictures")
      .upload(path, file, { contentType: file.type, cacheControl: "3600", upsert: false });
    if (uploadError) throw uploadError;

    const { data: existing, error: existingError } = await supabase
      .from("profile_details")
      .select("avatar_path")
      .eq("user_id", userId)
      .maybeSingle();
    if (existingError) throw existingError;
    const { error } = await supabase.from("profile_details").upsert({
      user_id: userId,
      avatar_path: path,
    }, { onConflict: "user_id" });
    if (error) throw error;
    if (activeUserId !== userId) return;

    avatarUrlCache.delete(path);
    activeAvatarPath = path;
    setAvatarElement(profilePicturePreview, activeDisplayName, path);
    profilePictureStatus.textContent = "Profile picture uploaded.";
    profilePictureFile.value = "";
    const previousPath = existing?.avatar_path;
    if (previousPath && previousPath !== path) {
      const { error: removeError } = await supabase.storage.from("profile-pictures").remove([previousPath]);
      if (removeError) profilePictureStatus.textContent = "Picture uploaded; the previous file could not be removed.";
    }
  } catch (error) {
    if (activeUserId === userId) {
      const message = error instanceof Error ? error.message : "upload failed";
      profilePictureStatus.textContent = `Could not upload profile picture: ${message}`;
    }
  } finally {
    if (activeUserId === userId) uploadProfilePictureButton.disabled = buttonWasDisabled;
  }
}

async function loadSharedGroupsForUser(targetUserId) {
  const { data, error } = await supabase
    .from("group_members")
    .select("group_id, groups(id, name)")
    .eq("user_id", targetUserId);
  if (error) throw error;
  const groups = (data ?? []).map((membership) => relatedRow(membership.groups)).filter(Boolean);
  return groups;
}

async function loadProfileViewer() {
  const targetUserId = profileViewerUserId;
  const userId = activeUserId;
  if (!targetUserId || !userId) return;
  const requestVersion = ++profileViewerRequestVersion;
  profileViewerStatus.textContent = "Loading profile and reviews...";
  profileViewerSummary.replaceChildren();
  profileViewerReviewList.replaceChildren();
  profileViewerPagination.hidden = true;

  try {
    const [profileResult, detailsResult, sharedGroups] = await Promise.all([
      supabase.from("profiles").select("user_id, display_name, handle").eq("user_id", targetUserId).maybeSingle(),
      supabase.from("profile_details")
        .select("user_id, avatar_path, favorite_movie_tmdb_id, movies!profile_details_favorite_movie_tmdb_id_fkey(tmdb_id, title, release_date, poster_path)")
        .eq("user_id", targetUserId)
        .maybeSingle(),
      loadSharedGroupsForUser(targetUserId),
    ]);
    if (requestVersion !== profileViewerRequestVersion || activeUserId !== userId) return;
    if (profileResult.error) throw profileResult.error;
    if (detailsResult.error) throw detailsResult.error;
    if (targetUserId !== userId && !sharedGroups.length) {
      profileViewerStatus.textContent = "You can view profiles only for people you currently share a group with.";
      return;
    }
    const profile = profileResult.data;
    if (!profile) throw new Error("This profile is no longer available.");
    const details = detailsResult.data ?? {};
    profileViewerHeading.textContent = profile.display_name || "Movie Night member";
    const identity = document.createElement("div");
    identity.className = "profile-viewer-identity";
    identity.append(makeAvatar(profile.display_name, details.avatar_path, "profile-avatar profile-avatar-large"));
    const identityText = document.createElement("div");
    const handle = document.createElement("p");
    handle.className = "field-help";
    handle.textContent = profile.handle ? `@${profile.handle}` : "Group member";
    identityText.append(handle);
    identity.append(identityText);
    profileViewerSummary.append(identity);
    const favorite = relatedRow(details.movies);
    if (favorite) {
      const favoriteBlock = document.createElement("div");
      favoriteBlock.className = "profile-viewer-favorite";
      renderFavoriteMovieSummary(favorite, favoriteBlock);
      profileViewerSummary.append(favoriteBlock);
    } else {
      const noFavorite = document.createElement("p");
      noFavorite.className = "field-help";
      noFavorite.textContent = "No favorite movie selected.";
      profileViewerSummary.append(noFavorite);
    }

    let query = supabase
      .from("viewings")
      .select("id, user_id, watched_at, rating, review, created_at, movies!inner(tmdb_id, title, release_date, poster_path)", { count: "exact" })
      .eq("user_id", targetUserId)
      .order("watched_at", { ascending: false })
      .order("created_at", { ascending: false })
      .range(profileViewerPage * movieNightsPerPage, (profileViewerPage + 1) * movieNightsPerPage - 1);
    if (profileViewerQuery) query = query.ilike("movies.title", `%${profileViewerQuery}%`);
    const { data: entries, error: historyError, count } = await query;
    if (requestVersion !== profileViewerRequestVersion || activeUserId !== userId) return;
    if (historyError) throw historyError;

    const sharedGroupNames = sharedGroups.map((group) => group.name);
    let reviewCount = 0;
    for (const entry of entries ?? []) {
      if (entry.review) reviewCount += 1;
      const card = renderViewingReviewCard(entry, { groupNames: entry.review ? sharedGroupNames : [] });
      if (card) profileViewerReviewList.append(card);
    }
    const total = count ?? 0;
    profileViewerPagination.dataset.total = String(total);
    profileViewerStatus.textContent = total
      ? `${total} watched movie${total === 1 ? "" : "s"} · ${reviewCount} review${reviewCount === 1 ? "" : "s"} on this page${profileViewerQuery ? " matching your search" : ""}.`
      : profileViewerQuery ? "No watched movies match your search." : "No watch history to show yet.";
    const pageCount = Math.max(1, Math.ceil(total / movieNightsPerPage));
    profileViewerPagination.hidden = total <= movieNightsPerPage;
    profileViewerPageLabel.textContent = `Page ${profileViewerPage + 1} of ${pageCount}`;
    profileViewerPreviousButton.disabled = profileViewerPage <= 0;
    profileViewerNextButton.disabled = profileViewerPage + 1 >= pageCount;
  } catch (error) {
    if (requestVersion === profileViewerRequestVersion && activeUserId === userId) {
      const message = error instanceof Error ? error.message : "database request failed";
      profileViewerStatus.textContent = `Could not load profile: ${message}`;
    }
  }
}

function openProfileViewer(targetUserId) {
  profileViewerUserId = targetUserId;
  profileViewerPage = 0;
  profileViewerQuery = "";
  profileReviewSearchInput.value = "";
  if (!profileViewerDialog.open) profileViewerDialog.showModal();
  void loadProfileViewer();
}

function relatedRow(value) {
  return Array.isArray(value) ? value[0] : value;
}

function groupRoleLabel(role) {
  if (role === "leader") return "Leader";
  if (role === "admin") return "Admin";
  return "Member";
}

async function searchUsersForInvite(groupId, query, resultsElement, statusElement) {
  if (!activeHandle) {
    statusElement.textContent = "Save a unique handle in your profile before inviting members.";
    return;
  }
  const searchHandle = query.trim().replace(/^@/, "").toLowerCase();
  if (!/^[a-z0-9_]{3,20}$/.test(searchHandle)) {
    statusElement.textContent = "Enter a handle with 3 to 20 letters, numbers, or underscores.";
    return;
  }

  const userId = activeUserId;
  statusElement.textContent = "Looking up handle...";
  resultsElement.replaceChildren();

  const { data, error } = await supabase
    .from("profiles")
    .select("user_id, display_name, handle")
    .eq("handle", searchHandle)
    .limit(1);

  if (error) {
    statusElement.textContent = `Could not search profiles: ${error.message}`;
    return;
  }
  if (userId !== activeUserId) return;

  const candidates = (data ?? []).filter((profile) => profile.user_id !== userId);
  if (!candidates.length) {
    statusElement.textContent = "No other profile uses that handle.";
    return;
  }

  statusElement.textContent = "Confirm the handle before sending the invitation.";
  for (const profile of candidates) {
    const result = document.createElement("div");
    result.className = "invite-result";
    const name = document.createElement("span");
    name.textContent = `@${profile.handle} · ${profile.display_name ?? "Movie Night member"}`;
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
        statusElement.textContent = `Invitation sent to @${profile.handle}.`;
        inviteButton.textContent = "Invitation sent";
      }
    });
    result.append(name, inviteButton);
    resultsElement.append(result);
  }
}

function createMovieNightLocationFields(initial = {}) {
  const fieldset = document.createElement("fieldset");
  fieldset.className = "movie-night-location-fields";
  const virtualLabel = document.createElement("label");
  virtualLabel.className = "virtual-movie-night-toggle";
  const virtualInput = document.createElement("input");
  virtualInput.type = "checkbox";
  virtualInput.checked = initial.isVirtual === true;
  const virtualText = document.createElement("span");
  virtualText.textContent = "Virtual movie night";
  virtualLabel.append(virtualInput, virtualText);

  const physicalFields = document.createElement("div");
  physicalFields.className = "movie-night-physical-location-fields";
  const locationNameLabel = document.createElement("label");
  locationNameLabel.textContent = "Location name (optional)";
  const locationNameInput = document.createElement("input");
  locationNameInput.type = "text";
  locationNameInput.maxLength = 120;
  locationNameInput.value = initial.locationName ?? "";
  locationNameInput.placeholder = "For example, Alex's house";
  locationNameLabel.append(locationNameInput);

  const addressLabel = document.createElement("label");
  addressLabel.textContent = "Address (optional)";
  const addressInput = document.createElement("input");
  addressInput.type = "text";
  addressInput.maxLength = 300;
  addressInput.value = initial.locationAddress ?? "";
  addressInput.placeholder = "Street address or directions";
  addressLabel.append(addressInput);
  physicalFields.append(locationNameLabel, addressLabel);

  const updateVisibility = () => {
    physicalFields.hidden = virtualInput.checked;
  };
  virtualInput.addEventListener("change", updateVisibility);
  updateVisibility();
  fieldset.append(virtualLabel, physicalFields);
  return { fieldset, virtualInput, locationNameInput, addressInput, updateVisibility };
}

function createMovieNightSuggestionLimitField(initialLimit = null) {
  const field = document.createElement("div");
  field.className = "movie-night-suggestion-limit";
  const label = document.createElement("label");
  const select = document.createElement("select");
  select.setAttribute("aria-label", "Maximum suggestions per member for this movie night");
  select.append(new Option("Unlimited", ""));
  for (let limit = 1; limit <= 20; limit += 1) {
    select.append(new Option(String(limit), String(limit)));
  }
  select.value = initialLimit === null ? "" : String(initialLimit);
  label.append("Maximum suggestions per member", select);
  const help = document.createElement("p");
  help.className = "field-help";
  help.textContent = "This limit applies only to this movie night.";
  field.append(label, help);
  return { field, select };
}

function openScheduleMovieNightDialog(group, canManage) {
  scheduleMovieNightForm.reset();
  scheduleMovieNightDialog.dataset.groupId = group.id;
  scheduleMovieNightDialog.dataset.canManage = String(canManage);
  scheduleMovieNightHeading.textContent = `Schedule a movie night for ${group.name}`;
  scheduleMovieNightTimeZone.textContent = `Date and time use ${activeTimeZone}. Leave the date blank for an unscheduled night.`;
  scheduleMovieNightLocationFields.replaceChildren();
  scheduleMovieNightLimitFields.replaceChildren();
  scheduleMovieNightLocation = canManage ? createMovieNightLocationFields() : null;
  scheduleMovieNightLimit = canManage ? createMovieNightSuggestionLimitField() : null;
  if (scheduleMovieNightLocation) scheduleMovieNightLocationFields.append(scheduleMovieNightLocation.fieldset);
  if (scheduleMovieNightLimit) scheduleMovieNightLimitFields.append(scheduleMovieNightLimit.field);
  scheduleMovieNightStatus.textContent = "";
  submitScheduleMovieNightButton.disabled = false;
  scheduleMovieNightDialog.showModal();
  scheduleMovieNightName.focus();
}

async function createMovieNight(groupId, title, scheduledFor, settings, statusElement, button) {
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
      is_virtual: settings?.isVirtual ?? false,
      location_name: settings?.isVirtual ? null : settings?.locationName || null,
      location_address: settings?.isVirtual ? null : settings?.locationAddress || null,
      max_suggestions_per_member: settings?.maxSuggestionsPerMember ?? null,
    });

    if (error) {
      statusElement.textContent = `Could not create movie night: ${error.message}`;
      return;
    }
    if (userId !== activeUserId) return;

    statusElement.textContent = `Created ${title}.`;
    scheduleMovieNightDialog.close();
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

async function updateMovieNight(movieNightId, title, scheduledFor, settings, statusElement, button) {
  const userId = activeUserId;
  if (!userId) return;

  button.disabled = true;
  statusElement.textContent = "Saving movie night changes...";
  try {
    const { data, error } = await supabase
      .from("movie_nights")
      .update({
        title,
        scheduled_for: scheduledFor,
        is_virtual: settings?.isVirtual ?? false,
        location_name: settings?.isVirtual ? null : settings?.locationName || null,
        location_address: settings?.isVirtual ? null : settings?.locationAddress || null,
        max_suggestions_per_member: settings?.maxSuggestionsPerMember ?? null,
      })
      .eq("id", movieNightId)
      .select("id")
      .maybeSingle();

    if (error) throw error;
    if (!data) throw new Error("This movie night can no longer be edited.");
    if (userId === activeUserId) await loadGroupsAndInvites(userId);
  } catch (error) {
    if (userId === activeUserId) {
      const message = error instanceof Error ? error.message : "database request failed";
      statusElement.textContent = `Could not update movie night: ${message}`;
      button.disabled = false;
    }
  }
}

async function cancelMovieNight(movieNightId, statusElement, button) {
  const userId = activeUserId;
  if (!userId) return;

  button.disabled = true;
  statusElement.textContent = "Cancelling movie night...";
  try {
    const { data, error } = await supabase.rpc("cancel_movie_night", {
      target_movie_night_id: movieNightId,
    });

    if (error) throw error;
    if (data !== true) throw new Error("This movie night can no longer be cancelled.");
    if (userId === activeUserId) await loadGroupsAndInvites(userId);
  } catch (error) {
    if (userId === activeUserId) {
      const message = error instanceof Error ? error.message : "database request failed";
      statusElement.textContent = `Could not cancel movie night: ${message}`;
      button.disabled = false;
    }
  }
}

async function deleteMovieNight(movieNightId, statusElement, button) {
  const userId = activeUserId;
  if (!userId) return;
  button.disabled = true;
  statusElement.textContent = "Deleting movie night...";
  const { data, error } = await supabase
    .from("movie_nights")
    .delete()
    .eq("id", movieNightId)
    .select("id")
    .maybeSingle();

  if (error || !data) {
    statusElement.textContent = `Could not delete movie night: ${error?.message ?? "permission denied"}`;
    button.disabled = false;
    return;
  }
  if (userId === activeUserId) await loadGroupsAndInvites(userId);
}

async function addMovieSuggestion(movieNightId, movie, statusElement, button) {
  const userId = activeUserId;
  if (!userId) {
    statusElement.textContent = "Sign in before suggesting a movie.";
    return;
  }
  if (!movieIsAllowedByProfile(movie)) {
    statusElement.textContent = "This title is outside your content settings. Update your account settings to include it.";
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
        certification: movie.certification || "Unknown",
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
    if (suggestionError?.code === "23514" && suggestionError.message?.includes("Suggestion limit reached")) {
      statusElement.textContent = "You have reached this group's suggestion limit for this movie night.";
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

    const allMovies = Array.isArray(data?.results) ? data.results : [];
    const metadataWarning = await refreshCachedMovieMetadata(allMovies);
    refreshVisibleSuggestionPosters(allMovies);
    const movies = filteredMoviesForProfile(allMovies);
    if (!movies.length) {
      statusElement.textContent = allMovies.length
        ? "No results match your content settings. Update them in Account to include more ratings."
        : "No movies found for that title.";
      return;
    }

    statusElement.textContent = metadataWarning
      ? `Choose a movie to suggest. Saved suggestion ratings could not be refreshed: ${metadataWarning}`
      : "Choose a movie to suggest.";
    for (const movie of movies) {
      const result = document.createElement("div");
      result.className = "night-movie-result";
      result.append(makePoster(movie.poster_path, movie.title, "w185"));
      const name = document.createElement("span");
      name.textContent = `${movie.title} (${movieYear(movie)}) Â· ${movie.certification || "Unknown"}`;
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

async function toggleMovieNightRsvp(night, isAttending, statusElement, button) {
  const userId = activeUserId;
  if (!userId) return;
  button.disabled = true;
  statusElement.textContent = isAttending ? "Updating your RSVP..." : "Adding your RSVP...";
  try {
    const result = isAttending
      ? await supabase.from("movie_night_rsvps")
        .delete()
        .eq("movie_night_id", night.id)
        .eq("user_id", userId)
      : await supabase.from("movie_night_rsvps").insert({
        movie_night_id: night.id,
        group_id: night.group_id,
        user_id: userId,
      });

    if (result.error) throw result.error;
    statusElement.textContent = isAttending ? "You are no longer attending." : "You are marked as attending.";
    if (userId === activeUserId) await loadGroupsAndInvites(userId);
  } catch (error) {
    const message = error instanceof Error ? error.message : "database request failed";
    statusElement.textContent = `Could not update your RSVP: ${message}`;
    button.disabled = false;
  }
}

function openMovieNightAttendees(night) {
  const attendees = Array.isArray(night.movie_night_rsvps) ? [...night.movie_night_rsvps] : [];
  attendees.sort((first, second) => {
    const firstProfile = relatedRow(first.profiles) ?? {};
    const secondProfile = relatedRow(second.profiles) ?? {};
    return (firstProfile.display_name ?? "").localeCompare(secondProfile.display_name ?? "", undefined, { sensitivity: "base" });
  });
  movieNightAttendeesHeading.textContent = `${night.title}: Attending`;
  movieNightAttendeesStatus.textContent = attendees.length
    ? `${attendees.length} member${attendees.length === 1 ? "" : "s"} attending.`
    : "No members have RSVP'd yet.";
  movieNightAttendeesList.replaceChildren();
  for (const attendee of attendees) {
    const profile = relatedRow(attendee.profiles) ?? {};
    const memberButton = document.createElement("button");
    memberButton.type = "button";
    memberButton.className = "profile-link movie-night-attendee-button";
    const displayName = profile.display_name || "Movie Night member";
    memberButton.textContent = `${displayName}${profile.handle ? ` (@${profile.handle})` : ""}`;
    memberButton.addEventListener("click", () => {
      movieNightAttendeesDialog.close();
      void openProfileViewer(attendee.user_id);
    });
    movieNightAttendeesList.append(memberButton);
  }
  movieNightAttendeesDialog.showModal();
}

function renderMovieNight(night, canManage = false) {
  const maxSuggestionsPerMember = night.max_suggestions_per_member ?? null;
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
  const allNightSuggestions = Array.isArray(night.suggestions) ? [...night.suggestions] : [];
  const nightSuggestions = allNightSuggestions;
  const ownSuggestionCount = allNightSuggestions.filter((suggestion) => suggestion.suggested_by === activeUserId).length;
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

  const scheduledAt = night.scheduled_for ? Date.parse(night.scheduled_for) : Number.POSITIVE_INFINITY;
  const canRsvp = night.status === "planning"
    && (!night.scheduled_for || (Number.isFinite(scheduledAt) && scheduledAt > Date.now()));
  const locationInfo = document.createElement("div");
  locationInfo.className = "movie-night-location-summary";
  if (night.is_virtual) {
    const virtualNote = document.createElement("p");
    virtualNote.className = "movie-night-location-label";
    virtualNote.textContent = "Virtual movie night";
    locationInfo.append(virtualNote);
  } else if (night.location_name || night.location_address) {
    const locationName = document.createElement("p");
    locationName.className = "movie-night-location-label";
    locationName.textContent = night.location_name || "In-person movie night";
    locationInfo.append(locationName);
    if (night.location_address) {
      const locationAddress = document.createElement("p");
      locationAddress.className = "movie-night-location-address";
      locationAddress.textContent = night.location_address;
      locationInfo.append(locationAddress);
    }
  }
  if (locationInfo.childElementCount) content.append(locationInfo);

  const rsvps = Array.isArray(night.movie_night_rsvps) ? night.movie_night_rsvps : [];
  const isAttending = rsvps.some((rsvp) => rsvp.user_id === activeUserId);
  const rsvpActions = document.createElement("div");
  rsvpActions.className = "movie-night-rsvp-actions";
  const attendingTotal = document.createElement("button");
  attendingTotal.type = "button";
  attendingTotal.className = "attending-total-button";
  attendingTotal.textContent = `${rsvps.length} attending`;
  attendingTotal.setAttribute("aria-label", `View ${rsvps.length} attending members for ${night.title}`);
  attendingTotal.addEventListener("click", () => openMovieNightAttendees(night));
  rsvpActions.append(attendingTotal);
  if (canRsvp) {
    const rsvpStatus = document.createElement("p");
    rsvpStatus.className = "movie-night-rsvp-status status";
    rsvpStatus.setAttribute("role", "status");
    rsvpStatus.setAttribute("aria-live", "polite");
    const rsvpButton = document.createElement("button");
    rsvpButton.type = "button";
    rsvpButton.className = isAttending ? "movie-night-rsvp-button rsvp-attending" : "movie-night-rsvp-button secondary-button";
    rsvpButton.textContent = isAttending ? "Attending" : "Attend";
    rsvpButton.setAttribute("aria-pressed", String(isAttending));
    rsvpButton.addEventListener("click", () => {
      void toggleMovieNightRsvp(night, isAttending, rsvpStatus, rsvpButton);
    });
    rsvpActions.append(rsvpButton, rsvpStatus);
  }
  content.append(rsvpActions);

  const canManageNight = canManage
    && night.status === "planning"
    && (!night.scheduled_for || (Number.isFinite(scheduledAt) && scheduledAt > Date.now()));
  if (canManageNight) {
    const management = document.createElement("div");
    management.className = "movie-night-management";
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "secondary-button movie-night-edit-button";
    editButton.textContent = "Edit details";
    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.className = "secondary-button movie-night-cancel-button";
    cancelButton.textContent = "Cancel movie night";
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "secondary-button danger-button movie-night-delete-button";
    deleteButton.textContent = "Delete movie night";
    const editForm = document.createElement("form");
    editForm.className = "movie-night-edit-form";
    editForm.hidden = true;

    const titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.minLength = 2;
    titleInput.maxLength = 80;
    titleInput.value = night.title;
    titleInput.setAttribute("aria-label", "Movie night name");
    titleInput.required = true;
    const timeInput = document.createElement("input");
    timeInput.type = "datetime-local";
    timeInput.value = formatDateTimeLocalInTimeZone(night.scheduled_for);
    timeInput.setAttribute("aria-label", `Movie night date and time in ${activeTimeZone}`);
    const timeZoneHelp = document.createElement("p");
    timeZoneHelp.className = "field-help";
    timeZoneHelp.textContent = `Date and time use ${activeTimeZone}.`;
    const locationFields = createMovieNightLocationFields({
      isVirtual: night.is_virtual,
      locationName: night.location_name,
      locationAddress: night.location_address,
    });
    const suggestionLimitFields = createMovieNightSuggestionLimitField(maxSuggestionsPerMember);
    const saveButton = document.createElement("button");
    saveButton.type = "submit";
    saveButton.textContent = "Save changes";
    const closeEditButton = document.createElement("button");
    closeEditButton.type = "button";
    closeEditButton.className = "secondary-button movie-night-close-edit";
    closeEditButton.textContent = "Close editor";
    const editStatus = document.createElement("p");
    editStatus.className = "movie-night-edit-status status";
    editStatus.setAttribute("role", "status");
    editStatus.setAttribute("aria-live", "polite");

    editButton.addEventListener("click", () => {
      editForm.hidden = !editForm.hidden;
      editButton.textContent = editForm.hidden ? "Edit details" : "Close editor";
      editForm.hidden ? titleInput.blur() : titleInput.focus();
    });
    closeEditButton.addEventListener("click", () => {
      editForm.hidden = true;
      editButton.textContent = "Edit details";
      titleInput.value = night.title;
      timeInput.value = formatDateTimeLocalInTimeZone(night.scheduled_for);
      locationFields.virtualInput.checked = night.is_virtual === true;
      locationFields.locationNameInput.value = night.location_name ?? "";
      locationFields.addressInput.value = night.location_address ?? "";
      locationFields.updateVisibility();
      suggestionLimitFields.select.value = maxSuggestionsPerMember === null ? "" : String(maxSuggestionsPerMember);
      editStatus.textContent = "";
    });
    editForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const title = titleInput.value.trim();
      if (title.length < 2 || title.length > 80) {
        editStatus.textContent = "Movie night names must be 2 to 80 characters.";
        return;
      }
      const localTime = timeInput.value;
      const updatedSchedule = localTime ? dateTimeLocalToIso(localTime, activeTimeZone) : null;
      if (localTime && !updatedSchedule) {
        editStatus.textContent = "That local time is invalid or skipped by a daylight-saving change. Choose another time.";
        return;
      }
      if (updatedSchedule && Date.parse(updatedSchedule) <= Date.now()) {
        editStatus.textContent = "Choose a future date and time to update this movie night.";
        return;
      }
      void updateMovieNight(night.id, title, updatedSchedule, {
        isVirtual: locationFields.virtualInput.checked,
        locationName: locationFields.locationNameInput.value.trim(),
        locationAddress: locationFields.addressInput.value.trim(),
        maxSuggestionsPerMember: suggestionLimitFields.select.value === ""
          ? null
          : Number(suggestionLimitFields.select.value),
      }, editStatus, saveButton);
    });
    cancelButton.addEventListener("click", () => {
      if (window.confirm(`Cancel "${night.title}"? Group members will see it in past movie nights.`)) {
        void cancelMovieNight(night.id, editStatus, cancelButton);
      }
    });
    deleteButton.addEventListener("click", () => {
      if (window.confirm(`Permanently delete "${night.title}" and all its suggestions and votes?`)) {
        void deleteMovieNight(night.id, editStatus, deleteButton);
      }
    });

    editForm.append(titleInput, timeInput, timeZoneHelp, locationFields.fieldset, suggestionLimitFields.field, saveButton, closeEditButton, editStatus);
    management.append(editButton, cancelButton, deleteButton, editForm);
    content.append(management);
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

  const limitNote = document.createElement("p");
  limitNote.className = "field-help suggestion-limit-note";
  limitNote.textContent = maxSuggestionsPerMember === null
    ? `Your suggestions: ${ownSuggestionCount}; no limit for this movie night.`
    : `Your suggestions: ${ownSuggestionCount} of ${maxSuggestionsPerMember} for this movie night.`;
  content.append(limitNote);

  for (const suggestion of nightSuggestions) {
    const movie = relatedRow(suggestion.movies);
    if (!movie) continue;
    const suggestionCard = document.createElement("div");
    suggestionCard.className = "suggestion-card";
    suggestionCard.dataset.movieId = String(movie.tmdb_id ?? suggestion.movie_tmdb_id);
    const posterAllowed = movieIsAllowedByProfile(movie);
    if (posterAllowed) {
      suggestionCard.append(makeSuggestionMovieButton(
        movie,
        makePoster(movie.poster_path, movie.title),
        "suggestion-poster-button",
      ));
    } else {
      const hiddenPoster = document.createElement("div");
      hiddenPoster.className = "poster-placeholder suggestion-poster-hidden";
      hiddenPoster.textContent = "Poster hidden";
      hiddenPoster.setAttribute("aria-label", "Poster hidden because this movie's rating is not enabled in your profile settings");
      suggestionCard.append(hiddenPoster);
    }

    const info = document.createElement("div");
    info.className = "suggestion-info";
    const movieTitle = document.createElement("h5");
    movieTitle.className = "suggestion-title";
    if (posterAllowed) movieTitle.append(makeSuggestionMovieButton(movie, movie.title));
    else movieTitle.textContent = movie.title;
    const suggesterProfile = relatedRow(suggestion.suggested_by_profile);
    const suggesterName = document.createElement("p");
    suggesterName.className = "suggestion-author";
    const displayName = suggesterProfile?.display_name?.trim();
    const handle = suggesterProfile?.handle?.trim();
    suggesterName.textContent = displayName
      ? `Suggested by ${displayName}${handle ? ` (@${handle})` : ""}`
      : "Suggested by a group member";
    const votes = Array.isArray(suggestion.votes) ? suggestion.votes : [];
    const totalVotes = suggestionVoteCount(suggestion);
    const voteSummary = document.createElement("p");
    voteSummary.className = "vote-summary";
    voteSummary.textContent = `${totalVotes} vote${totalVotes === 1 ? "" : "s"}`;

    let posterNote = null;
    if (!posterAllowed) {
      posterNote = document.createElement("p");
      posterNote.className = "field-help poster-hidden-note";
      posterNote.textContent = "Poster hidden by your content settings. Enable more ratings in Account to view it.";
    }
    info.append(movieTitle, suggesterName, voteSummary);
    if (posterNote) info.append(posterNote);

    const ownVote = votes.find((vote) => vote.user_id === activeUserId);
    const voteStatus = document.createElement("p");
    voteStatus.className = "vote-status";
    if (suggestion.suggested_by === activeUserId) {
      const ownSuggestionNote = document.createElement("p");
      ownSuggestionNote.className = "own-suggestion-note";
      ownSuggestionNote.textContent = "Your suggestion; your vote is automatically included.";
      info.append(ownSuggestionNote);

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
    if (maxSuggestionsPerMember !== null && ownSuggestionCount >= maxSuggestionsPerMember) {
      searchButton.disabled = true;
      searchStatus.textContent = "You have reached this group's limit for this movie night. Remove one of your suggestions to add another.";
    }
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

function getMovieNightSectionState(groupId) {
  const stateKey = `${activeUserId}:${groupId}`;
  if (!movieNightSectionStates.has(stateKey)) {
    movieNightSectionStates.set(stateKey, { upcomingPage: 0, pastPage: 0, pastOpen: false });
  }
  return movieNightSectionStates.get(stateKey);
}

function getGroupViewState(groupId) {
  const stateKey = `${activeUserId}:${groupId}`;
  if (!groupViewStates.has(stateKey)) groupViewStates.set(stateKey, { tab: "movie-nights" });
  return groupViewStates.get(stateKey);
}

function stopGroupChatSubscription() {
  groupChatLoadVersion += 1;
  if (groupChatSubscription) {
    void supabase.removeChannel(groupChatSubscription);
    groupChatSubscription = null;
  }
}

function appendPaginatedMovieNights(list, nights, sectionState, pageKey, emptyMessage, canManage) {
  if (!nights.length) {
    const empty = document.createElement("p");
    empty.className = "field-help";
    empty.textContent = emptyMessage;
    list.append(empty);
    return;
  }

  const pageCount = Math.ceil(nights.length / movieNightsPerPage);
  sectionState[pageKey] = Math.min(sectionState[pageKey], pageCount - 1);
  const currentPage = sectionState[pageKey];
  const firstIndex = currentPage * movieNightsPerPage;
  for (const night of nights.slice(firstIndex, firstIndex + movieNightsPerPage)) {
    list.append(renderMovieNight(night, canManage(night)));
  }

  if (pageCount < 2) return;
  const pagination = document.createElement("nav");
  pagination.className = "movie-night-pagination";
  pagination.setAttribute("aria-label", `${pageKey === "upcomingPage" ? "Upcoming" : "Past"} movie nights pages`);
  const previousButton = document.createElement("button");
  previousButton.type = "button";
  previousButton.className = "secondary-button";
  previousButton.textContent = "Previous";
  previousButton.disabled = currentPage === 0;
  previousButton.addEventListener("click", () => {
    sectionState[pageKey] = currentPage - 1;
    if (activeUserId) void loadGroupsAndInvites(activeUserId);
  });
  const pageLabel = document.createElement("span");
  pageLabel.textContent = `Page ${currentPage + 1} of ${pageCount}`;
  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "secondary-button";
  nextButton.textContent = "Next";
  nextButton.disabled = currentPage + 1 >= pageCount;
  nextButton.addEventListener("click", () => {
    sectionState[pageKey] = currentPage + 1;
    if (activeUserId) void loadGroupsAndInvites(activeUserId);
  });
  pagination.append(previousButton, pageLabel, nextButton);
  list.append(pagination);
}

async function changeGroupMute(groupId, mutedUserId, currentlyMuted, statusElement, button, groupRole) {
  const userId = activeUserId;
  if (!userId) return;
  button.disabled = true;
  statusElement.textContent = currentlyMuted ? "Unmuting member..." : "Muting member...";

  const result = currentlyMuted
    ? await supabase.from("group_muted_members")
      .delete()
      .eq("group_id", groupId)
      .eq("muter_id", userId)
      .eq("muted_user_id", mutedUserId)
    : await supabase.from("group_muted_members").insert({
      group_id: groupId,
      muter_id: userId,
      muted_user_id: mutedUserId,
    });

  if (result.error) {
    statusElement.textContent = `Could not update mute setting: ${result.error.message}`;
    button.disabled = false;
    return;
  }
  if (userId === activeUserId) await loadGroupChat(groupId, button.closest(".group-chat-panel"), groupRole);
}

async function kickGroupMember(groupId, member, statusElement, button) {
  const userId = activeUserId;
  const profile = relatedRow(member.profiles) ?? {};
  if (!userId || !window.confirm(`Remove @${profile.handle ?? "this member"} from the group? Their existing messages will remain for the group.`)) return;

  button.disabled = true;
  statusElement.textContent = "Removing group member...";
  const { data, error } = await supabase.rpc("remove_group_member", {
    target_group_id: groupId,
    target_user_id: member.user_id,
  });

  if (error || data !== true) {
    statusElement.textContent = `Could not remove member: ${error?.message ?? "only an Admin or Leader can remove a non-Leader"}`;
    button.disabled = false;
    return;
  }
  if (userId === activeUserId) await loadGroupsAndInvites(userId);
}

async function promoteGroupMemberToAdmin(groupId, member, statusElement, button) {
  const userId = activeUserId;
  if (!userId) return;
  button.disabled = true;
  statusElement.textContent = `Promoting @${relatedRow(member.profiles)?.handle ?? "member"} to Admin...`;
  const { data, error } = await supabase.rpc("promote_group_member_to_admin", {
    target_group_id: groupId,
    target_user_id: member.user_id,
  });

  if (error || data !== true) {
    statusElement.textContent = `Could not promote member: ${error?.message ?? "the role may have changed; refresh and try again"}`;
    button.disabled = false;
    return;
  }
  if (userId === activeUserId) await loadGroupsAndInvites(userId);
}

async function demoteGroupAdminToMember(groupId, member, statusElement, button) {
  const userId = activeUserId;
  if (!userId) return;
  const handle = relatedRow(member.profiles)?.handle;
  button.disabled = true;
  statusElement.textContent = `Removing Admin status from @${handle ?? "member"}...`;
  const { data, error } = await supabase.rpc("demote_group_admin_to_member", {
    target_group_id: groupId,
    target_user_id: member.user_id,
  });

  if (error || data !== true) {
    statusElement.textContent = `Could not remove Admin status: ${error?.message ?? "the role may have changed; refresh and try again"}`;
    button.disabled = false;
    return;
  }
  if (userId === activeUserId) await loadGroupsAndInvites(userId);
}

function requestLeadershipTransfer(groupId, member) {
  const profile = relatedRow(member.profiles) ?? {};
  pendingLeadershipTransfer = { groupId, userId: member.user_id };
  leaderTransferExplanation.textContent = `This will make ${profile.display_name ?? "this member"} (@${profile.handle ?? "member"}) the group's Leader and change your role to Admin. You will no longer be able to delete the group or transfer leadership, but you will keep Admin permissions.`;
  leaderTransferStatus.textContent = "";
  confirmLeaderTransferButton.disabled = false;
  leaderTransferDialog.showModal();
}

async function leaveGroup(groupId, groupName, statusElement, button) {
  const userId = activeUserId;
  if (!userId || !window.confirm(`Leave ${groupName}? You will need a new invitation to rejoin.`)) return;
  button.disabled = true;
  statusElement.textContent = "Leaving group...";
  const { data, error } = await supabase.rpc("leave_group", { target_group_id: groupId });
  if (error || data !== true) {
    statusElement.textContent = `Could not leave group: ${error?.message ?? "the Leader must transfer leadership before leaving"}`;
    button.disabled = false;
    return;
  }
  if (userId === activeUserId) await loadGroupsAndInvites(userId);
}

async function deleteGroup(groupId, groupName, statusElement, button) {
  const userId = activeUserId;
  const confirmation = `Delete ${groupName}? This permanently removes the group, all movie nights and suggestions, chat messages, invitations, and memberships.`;
  if (!userId || !window.confirm(confirmation)) return;
  button.disabled = true;
  statusElement.textContent = "Deleting group...";
  const { data, error } = await supabase.rpc("delete_group_as_leader", { target_group_id: groupId });
  if (error || data !== true) {
    statusElement.textContent = `Could not delete group: ${error?.message ?? "only the Leader can delete this group"}`;
    button.disabled = false;
    return;
  }
  selectedGroupId = null;
  if (userId === activeUserId) await loadGroupsAndInvites(userId);
}

async function loadGroupChat(groupId, chatPanel, groupRole) {
  const userId = activeUserId;
  if (!userId || !chatPanel) return;
  if (groupChatSubscription) {
    void supabase.removeChannel(groupChatSubscription);
    groupChatSubscription = null;
  }
  const requestVersion = ++groupChatLoadVersion;
  chatPanel.replaceChildren();

  const statusElement = document.createElement("p");
  statusElement.className = "group-chat-status status";
  statusElement.setAttribute("role", "status");
  statusElement.setAttribute("aria-live", "polite");
  statusElement.textContent = "Loading group chat...";
  chatPanel.append(statusElement);

  let membersResult;
  let profileDetailsResult;
  let messagesResult;
  let mutesResult;
  try {
    [membersResult, messagesResult, mutesResult] = await Promise.all([
      supabase
        .from("group_members")
        .select("user_id, role, profiles!group_members_user_id_fkey(display_name, handle)")
        .eq("group_id", groupId)
        .order("joined_at", { ascending: true }),
      supabase
        .from("group_messages")
        .select("id, group_id, sender_id, sender_display_name, sender_handle, sender_role, body, created_at")
        .eq("group_id", groupId)
        .order("created_at", { ascending: false }),
      supabase
        .from("group_muted_members")
        .select("muted_user_id, muted_at")
        .eq("group_id", groupId)
        .eq("muter_id", userId),
    ]);
  } catch (error) {
    if (requestVersion === groupChatLoadVersion && activeUserId === userId) {
      const message = error instanceof Error ? error.message : "network request failed";
      statusElement.textContent = `Could not load group chat: ${message}`;
    }
    return;
  }

  if (requestVersion !== groupChatLoadVersion || activeUserId !== userId) return;
  const memberIds = (membersResult.data ?? []).map((member) => member.user_id);
  try {
    if (!memberIds.length) {
      profileDetailsResult = { data: [], error: null };
    } else {
      profileDetailsResult = await supabase
        .from("profile_details")
        .select("user_id, avatar_path")
        .in("user_id", memberIds);
    }
  } catch (error) {
    if (requestVersion === groupChatLoadVersion && activeUserId === userId) {
      const message = error instanceof Error ? error.message : "network request failed";
      statusElement.textContent = `Could not load member profiles: ${message}`;
    }
    return;
  }
  const failedResult = [membersResult, profileDetailsResult, messagesResult, mutesResult].find((result) => result?.error);
  if (failedResult) {
    statusElement.textContent = `Could not load group chat: ${failedResult.error.message}`;
    return;
  }

  const members = membersResult.data ?? [];
  const profileDetailsByUser = new Map((profileDetailsResult.data ?? []).map((details) => [details.user_id, details]));
  const roleByUserId = new Map(members.map((member) => [member.user_id, member.role]));
  const canManageMembers = groupRole === "leader" || groupRole === "admin";
  const mutedAtByUser = new Map((mutesResult.data ?? []).map((mute) => [mute.muted_user_id, Date.parse(mute.muted_at)]));
  const memberDetails = document.createElement("details");
  memberDetails.className = "group-chat-members";
  const memberSummary = document.createElement("summary");
  memberSummary.textContent = `Group members (${members.length})`;
  const memberList = document.createElement("div");
  memberList.className = "group-chat-member-list";
  const memberStatus = document.createElement("p");
  memberStatus.className = "field-help group-member-status";
  memberStatus.textContent = "Mute hides only future messages from that person in your view.";
  memberList.append(memberStatus);

  for (const member of members) {
    const profile = relatedRow(member.profiles) ?? {};
    const row = document.createElement("div");
    row.className = "group-chat-member-row";
    const identity = document.createElement("button");
    identity.type = "button";
    identity.className = "profile-link member-profile-link";
    const displayName = profile.display_name || "Movie Night member";
    const identityText = document.createElement("span");
    identityText.textContent = member.user_id === userId
      ? `${displayName} (@${profile.handle ?? "you"}) · You`
      : `${displayName} (@${profile.handle ?? "member"})`;
    identity.append(makeAvatar(displayName, profileDetailsByUser.get(member.user_id)?.avatar_path, "profile-avatar chat-list-avatar"), identityText);
    identity.addEventListener("click", () => openProfileViewer(member.user_id));
    row.append(identity);
    const roleBadge = document.createElement("span");
    roleBadge.className = `group-role-badge group-role-${member.role}`;
    roleBadge.textContent = groupRoleLabel(member.role);
    row.append(roleBadge);

    if (member.user_id !== userId) {
      const isMuted = mutedAtByUser.has(member.user_id);
      const muteButton = document.createElement("button");
      muteButton.type = "button";
      muteButton.className = "secondary-button";
      muteButton.textContent = isMuted ? "Unmute" : "Mute";
      muteButton.addEventListener("click", () => {
        void changeGroupMute(groupId, member.user_id, isMuted, memberStatus, muteButton, groupRole);
      });
      row.append(muteButton);

      if (canManageMembers && member.role === "member") {
        const promoteButton = document.createElement("button");
        promoteButton.type = "button";
        promoteButton.className = "secondary-button promote-member-button";
        promoteButton.textContent = "Make Admin";
        promoteButton.addEventListener("click", () => {
          void promoteGroupMemberToAdmin(groupId, member, memberStatus, promoteButton);
        });
        row.append(promoteButton);
      }

      if (groupRole === "leader" && member.role === "admin") {
        const demoteButton = document.createElement("button");
        demoteButton.type = "button";
        demoteButton.className = "secondary-button demote-member-button";
        demoteButton.textContent = "Remove Admin";
        demoteButton.addEventListener("click", () => {
          void demoteGroupAdminToMember(groupId, member, memberStatus, demoteButton);
        });
        row.append(demoteButton);
      }

      if (groupRole === "leader" && member.role !== "leader") {
        const leaderButton = document.createElement("button");
        leaderButton.type = "button";
        leaderButton.className = "secondary-button transfer-leader-button";
        leaderButton.textContent = "Make Leader";
        leaderButton.addEventListener("click", () => requestLeadershipTransfer(groupId, member));
        row.append(leaderButton);
      }

      if (canManageMembers && member.role !== "leader") {
        const kickButton = document.createElement("button");
        kickButton.type = "button";
        kickButton.className = "secondary-button kick-member-button";
        kickButton.textContent = "Remove";
        kickButton.addEventListener("click", () => {
          void kickGroupMember(groupId, member, memberStatus, kickButton);
        });
        row.append(kickButton);
      }
    }
    memberList.append(row);
  }

  const ownMember = members.find((member) => member.user_id === userId);
  const memberActionRow = document.createElement("div");
  memberActionRow.className = "group-member-admin-actions";
  const memberActionStatus = document.createElement("p");
  memberActionStatus.className = "field-help group-member-status";
  if (ownMember?.role === "leader") {
    memberActionStatus.textContent = "Only the Leader can delete this group.";
    const deleteGroupButton = document.createElement("button");
    deleteGroupButton.type = "button";
    deleteGroupButton.className = "secondary-button danger-button";
    deleteGroupButton.textContent = "Delete group";
    deleteGroupButton.addEventListener("click", () => {
      void deleteGroup(groupId, "this group", memberActionStatus, deleteGroupButton);
    });
    memberActionRow.append(memberActionStatus, deleteGroupButton);
    memberList.append(memberActionRow);
  }
  memberDetails.append(memberSummary, memberList);

  const messageList = document.createElement("div");
  messageList.className = "group-chat-messages";
  messageList.setAttribute("aria-label", "Group chat messages");
  const messages = (messagesResult.data ?? []).reverse();
  let visibleMessageCount = 0;
  for (const message of messages) {
    const mutedAt = mutedAtByUser.get(message.sender_id);
    if (message.sender_id !== userId && mutedAt !== undefined && Date.parse(message.created_at) >= mutedAt) continue;
    const bubble = document.createElement("article");
    bubble.className = message.sender_id === userId ? "chat-message chat-message-own" : "chat-message";
    const messageHeader = document.createElement("div");
    messageHeader.className = "chat-message-header";
    const sender = document.createElement(message.sender_id ? "button" : "strong");
    if (message.sender_id) {
      sender.type = "button";
      sender.className = "profile-link chat-sender-profile";
      sender.addEventListener("click", () => openProfileViewer(message.sender_id));
      sender.append(makeAvatar(
        message.sender_display_name,
        profileDetailsByUser.get(message.sender_id)?.avatar_path,
        "profile-avatar chat-message-avatar",
      ));
      const senderName = document.createElement("span");
      senderName.textContent = `${message.sender_display_name} (@${message.sender_handle})`;
      sender.append(senderName);
    } else {
      sender.textContent = `${message.sender_display_name} (@${message.sender_handle})`;
    }
    const senderRole = roleByUserId.get(message.sender_id) ?? message.sender_role;
    const senderRoleBadge = document.createElement("span");
    senderRoleBadge.className = `chat-role-badge chat-role-${senderRole}`;
    senderRoleBadge.textContent = groupRoleLabel(senderRole);
    const timestamp = document.createElement("time");
    timestamp.dateTime = message.created_at;
    timestamp.textContent = formatDateTimeInTimeZone(message.created_at);
    messageHeader.append(sender, senderRoleBadge, timestamp);
    const body = document.createElement("p");
    body.textContent = message.body;
    bubble.append(messageHeader, body);
    messageList.append(bubble);
    visibleMessageCount += 1;
  }
  if (visibleMessageCount === 0) {
    const empty = document.createElement("p");
    empty.className = "field-help chat-empty-state";
    empty.textContent = "No unmuted messages to show yet. Start planning together.";
    messageList.append(empty);
  }

  const messageForm = document.createElement("form");
  messageForm.className = "group-chat-form";
  const messageInput = document.createElement("textarea");
  messageInput.maxLength = 2000;
  messageInput.rows = 3;
  messageInput.placeholder = "Write a message...";
  messageInput.setAttribute("aria-label", "Group chat message");
  messageInput.required = true;
  const sendButton = document.createElement("button");
  sendButton.type = "submit";
  sendButton.textContent = "Send message";
  if (!activeHandle) {
    messageInput.disabled = true;
    sendButton.disabled = true;
  }
  messageForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const body = messageInput.value.trim();
    if (!body || body.length > 2000) return;
    sendButton.disabled = true;
    statusElement.textContent = "Sending message...";
    const { error } = await supabase.from("group_messages").insert({
      group_id: groupId,
      sender_id: userId,
      sender_display_name: activeDisplayName || "Movie Night member",
      sender_handle: activeHandle,
      sender_role: groupRole,
      body,
    });
    if (error) {
      statusElement.textContent = `Could not send message: ${error.message}`;
      sendButton.disabled = false;
      return;
    }
    if (userId !== activeUserId) return;
    messageInput.value = "";
    await loadGroupChat(groupId, chatPanel, groupRole);
  });
  messageForm.append(messageInput, sendButton);

  statusElement.textContent = activeHandle
    ? "Messages are visible to current group members who were in the group when each message was sent."
    : "Save a unique handle in your profile before sending chat messages.";
  chatPanel.replaceChildren(memberDetails, statusElement, messageList, messageForm);
  messageList.scrollTop = messageList.scrollHeight;

  groupChatSubscription = supabase
    .channel(`group-chat-${groupId}-${userId}`)
    .on("postgres_changes", {
      event: "INSERT",
      schema: "public",
      table: "group_messages",
      filter: `group_id=eq.${groupId}`,
    }, () => {
      if (activeUserId === userId && selectedGroupId === groupId && !chatPanel.hidden) {
        void loadGroupChat(groupId, chatPanel, groupRole);
      }
    })
    .subscribe();
}

function renderGroups(memberships) {
  stopGroupChatSubscription();
  groupsList.replaceChildren();
  groupInviteArea.replaceChildren();
  groupSelector.replaceChildren();
  if (!memberships.length) {
    selectedGroupId = null;
    groupSelector.disabled = true;
    groupSelector.append(new Option("No groups yet", ""));
    groupsStatus.textContent = "You are not in a group yet. Create one or accept an invitation.";
    return;
  }

  groupSelector.disabled = false;
  for (const membership of memberships) {
    const group = relatedRow(membership.groups);
    if (!group) continue;
    groupSelector.append(new Option(group.name, membership.group_id));
  }
  const selectedMembership = memberships.find((membership) => membership.group_id === selectedGroupId)
    ?? memberships[0];
  selectedGroupId = selectedMembership.group_id;
  groupSelector.value = selectedGroupId;
  groupsStatus.textContent = `${memberships.length} group${memberships.length === 1 ? "" : "s"}.`;
  for (const membership of [selectedMembership]) {
    const group = relatedRow(membership.groups);
    if (!group) continue;

    const card = document.createElement("article");
    card.className = "group-card";
    const titleRow = document.createElement("div");
    titleRow.className = "group-heading-row";
    const heading = document.createElement("h3");
    heading.textContent = group.name;
    const leaveButton = document.createElement("button");
    leaveButton.type = "button";
    leaveButton.className = "secondary-button leave-group-button";
    leaveButton.textContent = "Leave group";
    if (membership.role === "leader") {
      leaveButton.addEventListener("click", () => {
        window.alert("You need to transfer leadership to another group member before you can leave this group.");
      });
    } else {
      leaveButton.addEventListener("click", () => {
        void leaveGroup(group.id, group.name, groupsStatus, leaveButton);
      });
    }
    titleRow.append(heading, leaveButton);
    const role = document.createElement("p");
    role.textContent = `Your group role: ${groupRoleLabel(membership.role)}.`;
    card.append(titleRow, role);

    const viewState = getGroupViewState(group.id);
    const groupTabs = document.createElement("nav");
    groupTabs.className = "group-view-tabs";
    groupTabs.setAttribute("role", "tablist");
    groupTabs.setAttribute("aria-label", `${group.name} sections`);
    const movieNightsTab = document.createElement("button");
    movieNightsTab.type = "button";
    movieNightsTab.className = "group-view-tab";
    movieNightsTab.id = `group-${group.id}-movie-nights-tab`;
    movieNightsTab.textContent = "Movie Nights";
    movieNightsTab.setAttribute("role", "tab");
    movieNightsTab.setAttribute("aria-controls", `group-${group.id}-movie-nights-panel`);
    const chatTab = document.createElement("button");
    chatTab.type = "button";
    chatTab.className = "group-view-tab";
    chatTab.id = `group-${group.id}-chat-tab`;
    chatTab.textContent = "Chat";
    chatTab.setAttribute("role", "tab");
    chatTab.setAttribute("aria-controls", `group-${group.id}-chat-panel`);
    const movieNightsPanel = document.createElement("div");
    movieNightsPanel.className = "group-view-panel movie-nights-panel";
    movieNightsPanel.id = `group-${group.id}-movie-nights-panel`;
    movieNightsPanel.setAttribute("role", "tabpanel");
    movieNightsPanel.setAttribute("aria-labelledby", movieNightsTab.id);
    const chatPanel = document.createElement("section");
    chatPanel.className = "group-view-panel group-chat-panel";
    chatPanel.id = `group-${group.id}-chat-panel`;
    chatPanel.setAttribute("role", "tabpanel");
    chatPanel.setAttribute("aria-labelledby", chatTab.id);

    function selectGroupTab(tabName) {
      viewState.tab = tabName;
      const isChat = tabName === "chat";
      movieNightsTab.setAttribute("aria-selected", String(!isChat));
      chatTab.setAttribute("aria-selected", String(isChat));
      movieNightsTab.tabIndex = isChat ? -1 : 0;
      chatTab.tabIndex = isChat ? 0 : -1;
      movieNightsPanel.hidden = isChat;
      chatPanel.hidden = !isChat;
      if (isChat) void loadGroupChat(group.id, chatPanel, membership.role);
      else stopGroupChatSubscription();
    }

    movieNightsTab.addEventListener("click", () => selectGroupTab("movie-nights"));
    chatTab.addEventListener("click", () => selectGroupTab("chat"));
    groupTabs.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const nextTab = viewState.tab === "movie-nights" ? chatTab : movieNightsTab;
      nextTab.focus();
      selectGroupTab(nextTab === chatTab ? "chat" : "movie-nights");
    });
    groupTabs.append(movieNightsTab, chatTab);
    card.append(groupTabs, movieNightsPanel, chatPanel);
    selectGroupTab(viewState.tab);

    const canManageNight = () => membership.role === "leader" || membership.role === "admin";
    const joinedAt = Date.parse(membership.joined_at ?? "");
    const nights = (Array.isArray(group.movie_nights) ? [...group.movie_nights] : [])
      .filter((night) => {
        const eventTime = Date.parse(night.scheduled_for ?? night.created_at ?? "");
        if (!Number.isFinite(joinedAt) || !Number.isFinite(eventTime)) return false;
        return night.scheduled_for ? eventTime > joinedAt : eventTime >= joinedAt;
      });
    const sectionState = getMovieNightSectionState(group.id);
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
    const upcomingSection = document.createElement("section");
    upcomingSection.className = "movie-night-section";
    const upcomingHeading = document.createElement("h4");
    upcomingHeading.className = "group-nights-heading";
    upcomingHeading.textContent = "Upcoming movie nights";
    const scheduleNightButton = document.createElement("button");
    scheduleNightButton.type = "button";
    scheduleNightButton.className = "schedule-movie-night-button";
    scheduleNightButton.textContent = "Schedule Movie Night";
    scheduleNightButton.addEventListener("click", () => openScheduleMovieNightDialog(group, canManageNight()));
    const upcomingHeader = document.createElement("div");
    upcomingHeader.className = "movie-night-section-header";
    upcomingHeader.append(upcomingHeading, scheduleNightButton);
    const upcomingList = document.createElement("div");
    upcomingList.className = "movie-night-list";
    appendPaginatedMovieNights(
      upcomingList,
      upcomingNights,
      sectionState,
      "upcomingPage",
      nights.length ? "No upcoming movie nights." : "Movie nights scheduled after you joined will appear here.",
      canManageNight,
    );
    upcomingSection.append(upcomingHeader, upcomingList);
    movieNightsPanel.append(upcomingSection);

    const pastDetails = document.createElement("details");
    pastDetails.className = "past-nights-dropdown";
    pastDetails.open = sectionState.pastOpen;
    pastDetails.addEventListener("toggle", () => {
      sectionState.pastOpen = pastDetails.open;
    });
    const pastSummary = document.createElement("summary");
    pastSummary.className = "group-nights-heading past-nights-heading";
    pastSummary.textContent = "Past movie nights";
    const pastList = document.createElement("div");
    pastList.className = "movie-night-list past-movie-night-list";
    appendPaginatedMovieNights(
      pastList,
      pastNights,
      sectionState,
      "pastPage",
      "Past movie nights will appear here after they finish.",
      canManageNight,
    );
    pastDetails.append(pastSummary, pastList);
    movieNightsPanel.append(pastDetails);

    const details = document.createElement("details");
    details.className = "group-invite-details";
    const summary = document.createElement("summary");
    summary.textContent = "Invite a friend";
    const form = document.createElement("form");
    form.className = "group-invite-form";
    const input = document.createElement("input");
    input.type = "search";
    input.minLength = 3;
    input.maxLength = 21;
    input.placeholder = "Enter an exact handle";
    input.setAttribute("aria-label", `Enter a handle to invite to ${group.name}`);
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
    groupInviteArea.append(details);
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
        .select("group_id, role, joined_at, groups(id, name, created_by, movie_nights(id, group_id, title, scheduled_for, status, created_by, created_at, is_virtual, location_name, location_address, max_suggestions_per_member, movie_night_rsvps(group_id, user_id, profiles!movie_night_rsvps_user_id_fkey(display_name, handle)), suggestions!suggestions_movie_night_id_fkey(id, movie_tmdb_id, suggested_by, created_at, movies(tmdb_id, title, release_date, poster_path, certification), suggested_by_profile:profiles!suggestions_suggested_by_fkey(display_name, handle), votes(user_id, vote_value))))")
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
  if (response === "accepted" && !activeHandle) {
    invitationsStatus.textContent = "Save a unique handle in your profile before joining a group.";
    return;
  }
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
  activeEditingViewingId = null;
  activeMovieFromHistory = false;
  viewingForm.reset();
  commitMovieRating(null);
  viewingForm.hidden = false;
  ratingEditorFields.hidden = false;
  reviewEditorFields.hidden = false;
  viewingFormHeading.textContent = "Log that you watched it";
  saveViewingButton.textContent = "Save to watch history";
  movieDialogHeading.textContent = "Movie details";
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
  if (!movieIsAllowedByProfile(movie)) {
    movieDetailContent.textContent = "This title is outside your content settings. Update them in Account to include it.";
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
  details.push(`U.S. rating ${movie.certification || "Unknown"}`);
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
  if (activeUserId !== (user?.id ?? null)) {
    activeDisplayName = null;
    activeHandle = null;
    activeFavoriteMovie = null;
    activeAvatarPath = null;
    activeAllowMatureContent = false;
  }
  activeUserId = user?.id ?? null;

  loginForm.hidden = Boolean(user);
  profileSection.hidden = !user;
  pageTabs.hidden = !user;
  movieSearchButton.disabled = false;

  if (!user) {
    loginForm.reset();
    profileForm.reset();
    activeDisplayName = null;
    activeHandle = null;
    activeFavoriteMovie = null;
    activeAvatarPath = null;
    activeAllowMatureContent = false;
    selectedGroupId = null;
    watchHistoryPage = 0;
    watchHistoryQuery = "";
    watchHistoryTotal = 0;
    watchHistorySearchInput.value = "";
    watchHistoryPagination.hidden = true;
    profileDetailsLoadVersion += 1;
    favoriteSearchVersion += 1;
    uploadProfilePictureButton.disabled = false;
    favoriteMovieSearchButton.disabled = false;
    avatarUrlCache.clear();
    profilePreferencesLoadedFor = null;
    stopGroupChatSubscription();
    if (movieNightArchiveTimer !== null) window.clearTimeout(movieNightArchiveTimer);
    movieNightArchiveTimer = null;
    movieResults.replaceChildren();
    watchHistoryVersion += 1;
    groupsLoadVersion += 1;
    watchHistoryList.replaceChildren();
    watchHistoryStatus.textContent = "";
    groupsList.replaceChildren();
    groupInviteArea.replaceChildren();
    groupSelector.replaceChildren(new Option("No groups yet", ""));
    invitationsList.replaceChildren();
    activeFavoriteMovie = null;
    profilePicturePreview.textContent = "";
    allowMatureContentInput.checked = false;
    allowMatureContentInput.disabled = false;
    profilePictureStatus.textContent = "";
    favoriteMovieStatus.textContent = "";
    favoriteMovieResults.replaceChildren();
    favoriteMovieQueryInput.value = "";
    renderFavoriteMovieSummary(null);
    profilePictureFile.value = "";
    profileViewerUserId = null;
    profileViewerRequestVersion += 1;
    profileViewerSummary.replaceChildren();
    profileViewerReviewList.replaceChildren();
    profileViewerPagination.hidden = true;
    profileViewerStatus.textContent = "";
    if (profileViewerDialog.open) profileViewerDialog.close();
    groupReviewsList.replaceChildren();
    groupReviewsStatus.textContent = "";
    groupReviewsRequestVersion += 1;
    if (groupReviewsDialog.open) groupReviewsDialog.close();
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
  handleInput.disabled = true;
  defaultPageInput.disabled = true;
  timeZoneInput.disabled = true;
  allowMatureContentInput.disabled = true;
  saveProfileButton.disabled = true;

  const { data, error } = await supabase
    .from("profiles")
    .select("display_name, handle, default_page, time_zone")
    .eq("user_id", user.id)
    .maybeSingle();

  if (loadVersion !== profileLoadVersion || activeUserId !== user.id) return;

  displayNameInput.disabled = false;
  handleInput.disabled = false;
  defaultPageInput.disabled = false;
  timeZoneInput.disabled = false;
  allowMatureContentInput.disabled = false;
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
  activeDisplayName = data?.display_name ?? null;
  handleInput.value = data?.handle ?? "";
  activeHandle = data?.handle ?? null;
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
  void loadOwnProfileDetails(user.id);
  void loadGroupsAndInvites(user.id);
  if (profilePreferencesLoadedFor !== user.id) {
    setActivePage(preferredPage);
    profilePreferencesLoadedFor = user.id;
  }
  profileStatus.textContent = !data?.display_name
    ? "Choose a display name and unique handle to finish setting up your profile."
    : !data?.handle
      ? "Choose a unique handle before creating or joining a group."
      : "Your profile is ready.";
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
  if (!activeHandle) {
    groupsStatus.textContent = "Save a unique handle in your profile before creating or joining a group.";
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
    groupsStatus.textContent = `Created ${name}. You are its Leader.`;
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

groupSelector.addEventListener("change", () => {
  selectedGroupId = groupSelector.value || null;
  if (activeUserId) void loadGroupsAndInvites(activeUserId);
});

cancelLeaderTransferButton.addEventListener("click", () => {
  pendingLeadershipTransfer = null;
  leaderTransferDialog.close();
});

leaderTransferDialog.addEventListener("cancel", () => {
  pendingLeadershipTransfer = null;
});

confirmLeaderTransferButton.addEventListener("click", async () => {
  const transfer = pendingLeadershipTransfer;
  const userId = activeUserId;
  if (!transfer || !userId) return;

  confirmLeaderTransferButton.disabled = true;
  leaderTransferStatus.textContent = "Transferring leadership...";
  const { data, error } = await supabase.rpc("transfer_group_leadership", {
    target_group_id: transfer.groupId,
    target_user_id: transfer.userId,
  });

  if (error || data !== true) {
    leaderTransferStatus.textContent = `Could not transfer leadership: ${error?.message ?? "your role or the selected member may have changed"}`;
    confirmLeaderTransferButton.disabled = false;
    return;
  }

  pendingLeadershipTransfer = null;
  leaderTransferDialog.close();
  if (userId === activeUserId) await loadGroupsAndInvites(userId);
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

  const handle = handleInput.value.trim().replace(/^@/, "").toLowerCase();
  if (!/^[a-z0-9_]{3,20}$/.test(handle)) {
    profileStatus.textContent = "Your handle must use 3 to 20 letters, numbers, or underscores.";
    handleInput.focus();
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
  handleInput.disabled = true;
  allowMatureContentInput.disabled = true;
  profileStatus.textContent = "Saving your account settings…";

  const profileResult = await supabase.from("profiles").upsert(
    { user_id: userId, display_name: displayName, handle, default_page: defaultPage, time_zone: timeZone },
    { onConflict: "user_id" },
  );
  const detailsResult = profileResult.error
    ? { error: null }
    : await supabase.from("user_preferences").upsert(
      { user_id: userId, allow_mature_content: allowMatureContentInput.checked },
      { onConflict: "user_id" },
    );

  if (activeUserId !== userId) return;
  saveProfileButton.disabled = false;
  defaultPageInput.disabled = false;
  handleInput.disabled = false;
  allowMatureContentInput.disabled = false;

  if (profileResult.error?.code === "23505") {
    profileStatus.textContent = "That handle is already in use. Choose another.";
  } else if (profileResult.error) {
    profileStatus.textContent = `Could not save your account settings: ${profileResult.error.message}`;
  } else if (detailsResult.error) {
    allowMatureContentInput.checked = activeAllowMatureContent;
    profileStatus.textContent = `Account settings were saved, but the content preference could not be saved: ${detailsResult.error.message}`;
  } else {
    activeTimeZone = timeZone;
    activeDisplayName = displayName;
    activeHandle = handle;
    activeAllowMatureContent = allowMatureContentInput.checked;
    setAvatarElement(profilePicturePreview, displayName, activeAvatarPath);
    profileStatus.textContent = "Account settings saved. Friends can find you by your unique handle.";
    await loadGroupsAndInvites(userId);
  }
});

uploadProfilePictureButton.addEventListener("click", () => void uploadProfilePicture());

favoriteMovieSearchButton.addEventListener("click", async () => {
  const query = favoriteMovieQueryInput.value.trim();
  if (query.length < 2 || query.length > 100) {
    favoriteMovieStatus.textContent = "Enter a movie title between 2 and 100 characters.";
    return;
  }
  const requestVersion = ++favoriteSearchVersion;
  const userId = activeUserId;
  favoriteMovieSearchButton.disabled = true;
  favoriteMovieStatus.textContent = "Searching TMDB...";
  favoriteMovieResults.replaceChildren();
  try {
    const { data, error } = await supabase.functions.invoke("tmdb-search", {
      body: { action: "search", query },
    });
    if (requestVersion !== favoriteSearchVersion || activeUserId !== userId) return;
    if (error) throw error;
    const allMovies = Array.isArray(data?.results) ? data.results : [];
    const metadataWarning = await refreshCachedMovieMetadata(allMovies);
    const movies = filteredMoviesForProfile(allMovies);
    favoriteMovieStatus.textContent = movies.length
      ? `Choose your favorite from ${movies.length} result${movies.length === 1 ? "" : "s"}.`
      : allMovies.length
        ? "No results match your content settings. Update them in Account to include more ratings."
        : "No movies found. Try another title.";
    if (metadataWarning) favoriteMovieStatus.textContent += ` Saved suggestion ratings could not be refreshed: ${metadataWarning}`;
    for (const movie of movies) {
      const result = document.createElement("div");
      result.className = "favorite-movie-result";
      result.append(makePoster(movie.poster_path, movie.title, "w185"));
      const title = document.createElement("span");
      title.textContent = `${movie.title}${movie.release_date ? ` (${movie.release_date.slice(0, 4)})` : ""} Â· ${movie.certification || "Unknown"}`;
      const choose = document.createElement("button");
      choose.type = "button";
      choose.textContent = "Set as favorite";
      choose.addEventListener("click", () => void chooseFavoriteMovie(movie));
      result.append(title, choose);
      favoriteMovieResults.append(result);
    }
  } catch (error) {
    if (requestVersion === favoriteSearchVersion && activeUserId === userId) {
      const message = error instanceof Error ? error.message : "movie search failed";
      favoriteMovieStatus.textContent = `Could not search TMDB: ${message}`;
    }
  } finally {
    if (requestVersion === favoriteSearchVersion && activeUserId === userId) favoriteMovieSearchButton.disabled = false;
  }
});

favoriteMovieQueryInput.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  favoriteMovieSearchButton.click();
});

watchHistorySearchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  watchHistoryQuery = watchHistorySearchInput.value.trim();
  watchHistoryPage = 0;
  if (activeUserId) void loadWatchHistory(activeUserId);
});

watchHistoryPreviousButton.addEventListener("click", () => {
  if (watchHistoryPage <= 0 || !activeUserId) return;
  watchHistoryPage -= 1;
  void loadWatchHistory(activeUserId);
});

watchHistoryNextButton.addEventListener("click", () => {
  if ((watchHistoryPage + 1) * movieNightsPerPage >= watchHistoryTotal || !activeUserId) return;
  watchHistoryPage += 1;
  void loadWatchHistory(activeUserId);
});

profileReviewSearchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  profileViewerQuery = profileReviewSearchInput.value.trim();
  profileViewerPage = 0;
  void loadProfileViewer();
});

profileViewerPreviousButton.addEventListener("click", () => {
  if (profileViewerPage <= 0) return;
  profileViewerPage -= 1;
  void loadProfileViewer();
});

profileViewerNextButton.addEventListener("click", () => {
  if (profileViewerPage + 1 >= Math.ceil((Number(profileViewerPagination.dataset.total) || 0) / movieNightsPerPage)) return;
  profileViewerPage += 1;
  void loadProfileViewer();
});

closeProfileViewerButton.addEventListener("click", () => profileViewerDialog.close());
profileViewerDialog.addEventListener("close", () => {
  profileViewerRequestVersion += 1;
  profileViewerUserId = null;
});

closeGroupReviewsButton.addEventListener("click", () => groupReviewsDialog.close());
groupReviewsDialog.addEventListener("close", () => {
  groupReviewsRequestVersion += 1;
});

closeMovieNightAttendeesButton.addEventListener("click", () => movieNightAttendeesDialog.close());

closeScheduleMovieNightButton.addEventListener("click", () => scheduleMovieNightDialog.close());
cancelScheduleMovieNightButton.addEventListener("click", () => scheduleMovieNightDialog.close());
scheduleMovieNightForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const groupId = scheduleMovieNightDialog.dataset.groupId;
  const canManage = scheduleMovieNightDialog.dataset.canManage === "true";
  const title = scheduleMovieNightName.value.trim();
  if (!groupId || title.length < 2 || title.length > 80) {
    scheduleMovieNightStatus.textContent = "Movie night names must be 2 to 80 characters.";
    return;
  }
  const dateValue = scheduleMovieNightTime.value;
  const scheduledFor = dateValue ? dateTimeLocalToIso(dateValue, activeTimeZone) : null;
  if (dateValue && !scheduledFor) {
    scheduleMovieNightStatus.textContent = "That local time is invalid or skipped by a daylight-saving change. Choose another time.";
    return;
  }
  const settings = canManage
    ? {
      isVirtual: scheduleMovieNightLocation?.virtualInput.checked ?? false,
      locationName: scheduleMovieNightLocation?.locationNameInput.value.trim() ?? "",
      locationAddress: scheduleMovieNightLocation?.addressInput.value.trim() ?? "",
      maxSuggestionsPerMember: scheduleMovieNightLimit?.select.value
        ? Number(scheduleMovieNightLimit.select.value)
        : null,
    }
    : null;
  void createMovieNight(groupId, title, scheduledFor, settings, scheduleMovieNightStatus, submitScheduleMovieNightButton);
});

viewingForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!activeUserId || !activeDetailMovie) {
    viewingStatus.textContent = "Open a movie's details while signed in before saving it.";
    return;
  }

  const userId = activeUserId;
  const movie = activeDetailMovie;
  const editingViewingId = activeEditingViewingId;
  const movieFromHistory = activeMovieFromHistory;
  const dateOnlyMode = movieFromHistory && !editingViewingId;
  const watchedAt = watchedDateInput.value;
  const today = localDateString();
  if (!watchedAt || watchedAt > today) {
    viewingStatus.textContent = "Choose today or an earlier date for a movie you watched.";
    return;
  }

  const ratingText = movieRatingInput.value.trim();
  const rating = dateOnlyMode || ratingText === "" ? null : Number(ratingText);
  if (rating !== null && (!Number.isFinite(rating) || rating < 0 || rating > 5 || !Number.isInteger(rating * 2))) {
    viewingStatus.textContent = "Choose a rating from 0 to 5 stars in half-star steps.";
    return;
  }

  const reviewText = dateOnlyMode ? "" : movieReviewInput.value.trim();
  saveViewingButton.disabled = true;
  viewingStatus.textContent = dateOnlyMode ? "Adding watch date..." : "Saving your viewing...";

  try {
    if (!movieFromHistory) {
      const { error: movieError } = await supabase.from("movies").upsert(
        {
          tmdb_id: movie.id,
          title: movie.title,
          release_date: movie.release_date || null,
          poster_path: movie.poster_path || null,
          certification: movie.certification || "Unknown",
          overview: movie.overview || null,
        },
        { onConflict: "tmdb_id" },
      );
      if (movieError) throw movieError;
    }
    if (activeUserId !== userId) return;

    const viewingValues = {
        user_id: userId,
        movie_tmdb_id: movie.id,
        watched_at: watchedAt,
        rating,
        review: reviewText || null,
    };
    if (dateOnlyMode) {
      const { error: viewingError } = await supabase.from("viewings").insert(viewingValues);
      if (viewingError) throw viewingError;
    } else if (editingViewingId) {
      const { data: updatedViewing, error: viewingError } = await supabase.from("viewings")
        .update(viewingValues)
        .eq("id", editingViewingId)
        .eq("user_id", userId)
        .select("id")
        .maybeSingle();
      if (viewingError) throw viewingError;
      if (!updatedViewing) throw new Error("That viewing could not be found. Refresh your watch history and try again.");
    } else {
      const { error: viewingError } = await supabase.from("viewings").upsert(
        viewingValues,
        { onConflict: "user_id,movie_tmdb_id,watched_at" },
      );
      if (viewingError) throw viewingError;
    }
    if (activeUserId !== userId) return;

    viewingStatus.textContent = editingViewingId ? "Viewing updated." : "Saved to your watch history.";
    watchHistoryPage = 0;
    if (movieDetailDialog.open) movieDetailDialog.close();
    void loadWatchHistory(userId);
  } catch (error) {
    if (activeUserId === userId) {
      const message = error instanceof Error ? error.message : "database request failed";
      viewingStatus.textContent = dateOnlyMode && error?.code === "23505"
        ? "You already have a watch date for that day. Edit that viewing to change its rating or review."
        : `Could not save this viewing: ${message}`;
    }
  } finally {
    if (activeUserId === userId && activeDetailMovie === movie) {
      saveViewingButton.disabled = false;
    }
  }
});

for (const tabButton of pageTabButtons) {
  tabButton.addEventListener("click", () => {
    setActivePage(tabButton.dataset.pageTab);
    if (activePage === "groups" && activeUserId) void loadGroupsAndInvites(activeUserId);
  });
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
  if (activePage === "groups" && activeUserId) void loadGroupsAndInvites(activeUserId);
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

  const allResults = Array.isArray(data?.results) ? data.results : [];
  const metadataWarning = await refreshCachedMovieMetadata(allResults);
  const results = filteredMoviesForProfile(allResults);
  renderMovieResults(results);
  movieSearchStatus.textContent = results.length
    ? `Found ${results.length} movies.`
    : allResults.length
      ? "No results match your content settings. Update them in Account to include more ratings."
      : "No movies found. Try a different title.";
  if (metadataWarning) movieSearchStatus.textContent += ` Saved suggestion ratings could not be refreshed: ${metadataWarning}`;
});

closeMovieDetailButton.addEventListener("click", () => {
  if (movieDetailDialog.open) movieDetailDialog.close();
});

movieDetailDialog.addEventListener("close", () => {
  movieDetailVersion += 1;
  activeDetailMovie = null;
  activeEditingViewingId = null;
  activeMovieFromHistory = false;
  viewingForm.hidden = false;
  ratingEditorFields.hidden = false;
  reviewEditorFields.hidden = false;
  viewingFormHeading.textContent = "Log that you watched it";
  saveViewingButton.textContent = "Save to watch history";
  movieDialogHeading.textContent = "Movie details";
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
