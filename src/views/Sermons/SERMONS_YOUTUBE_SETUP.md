# Sermons Page – Full YouTube Functionality (Elevation-style)

**Reference:** [Elevation Church Sermons](https://www.elevationchurch.org/sermons) – featured latest sermon, grid with thumbnails, filters, search, sermon detail pages, “Load more”.

---

## Option 1: No API key (RSS only)

You can make the sermons page show **real latest videos** from your YouTube channel **without any API key**.

1. **Get your channel ID (one-time)**  
   - Open your channel: e.g. `https://www.youtube.com/@NBCFConline`  
   - Right‑click the page → **View Page Source** (or `Ctrl+U`)  
   - Search for `"channel_id"` or `"externalId"`  
   - Copy the value that looks like `UCxxxxxxxxxxxxxxxxxx` (starts with `UC`, 24 characters).

2. **Add to `.env.local`**  
   ```env
   YOUTUBE_CHANNEL_ID=UCxxxxxxxxxxxxxxxxxx
   ```  
   Do **not** use the `@` handle here; the RSS feed needs the actual channel ID.

3. **Restart the dev server** and open `/sermons`.  
   The “Latest Sermons” section will load from YouTube’s **public RSS feed** (no API key, no quota).

**With RSS only:**  
- Latest sermons list works (thumbnails, titles, links).  
- Search and “Most popular” sort will not work (they need an API key).  
- Duration and view count are not available from RSS.

---

## Option 2: With API key (full features)

For **search** and **view counts / duration**, add a YouTube Data API v3 key and use it together with the channel ID. See “What’s needed” below.

---

## What Elevation Does

- **CMS-driven content:** Sermons come from DatoCMS (thumbnails, title, speaker, link to detail page).
- **Featured “latest”** at top with “Watch sermon” / “Watch full experience”.
- **Grid of sermons** with thumbnail, title, pastor name, link to `/sermons/[slug]`.
- **Filters** and **search** to discover sermons.
- **“Load more”** for pagination.
- **Detail page** per sermon (e.g. `/sermons/this-may-be-plan-c`) for watch/embed.

---

## What NBCFC Has vs What’s Needed

### Already in place

- **YouTube API route** (`/api/youtube`) with `action=latest`, `action=search`, `action=video`.
- **YouTube service** (`src/lib/youtube.ts`): `getLatestVideos()`, `searchVideos(query)`, `getVideoById(videoId)`.
- **Sermons page** fetches “latest” via `fetchYouTubeVideos({ maxResults: 6 })` and shows cards; fallback content when API fails.
- **Env template** (`.env.example`): `YOUTUBE_API_KEY`, `YOUTUBE_CHANNEL_ID`.

### Required for full operation

1. **Environment variables (required for live YouTube data)**  
   In `.env.local` (or production env):
   - `YOUTUBE_API_KEY` – YouTube Data API v3 key from [Google Cloud Console](https://console.cloud.google.com/). Enable “YouTube Data API v3”.
   - `YOUTUBE_CHANNEL_ID` – NBCFC YouTube channel **ID** (e.g. `UCxxxxxxxxxx`).  
     The handle `@NBCFConline` is resolved in code when channel ID is missing, but using a resolved **channel ID** is more reliable. To get it: open [YouTube channel](https://www.youtube.com/@NBCFConline) → About → “Share channel” or use the API once with the handle and copy the returned `channelId`.

2. **Search wired to the API**  
   - When the user types in the search box, call the API with `action=search&query=<searchTerm>` (or use the existing `fetchYouTubeVideos` pattern with a search option) and show those results.
   - Optional: debounce (e.g. 300–400 ms) so every keystroke doesn’t hit the API.

3. **Sort (client-side)**  
   - “Newest first” / “Oldest first”: sort the fetched list by `publishedAt`.
   - “Most popular”: sort by `viewCount` (already returned by the API).
   - “By series”: YouTube doesn’t expose series in the same way as Elevation’s CMS; either hide this option or map it to something (e.g. playlist) if you add playlist support later.

4. **Optional – sermon detail page**  
   - Route: `/sermons/[id]` (e.g. YouTube video ID).
   - Fetch one video with `getVideoById(videoId)` (or `/api/youtube?action=video&videoId=xxx`).
   - Render title, description, date, and an embedded player (iframe or a React YouTube component). Link each card to `/sermons/[id]` instead of (or in addition to) opening YouTube in a new tab.

5. **Optional – “Load more”**  
   - YouTube API returns a `nextPageToken` for pagination. Extend the API route to accept `pageToken` and return it; on the front end, “Load more” appends the next page of results to the list (and shows a loading state).

6. **Optional – featured “latest” block**  
   - Like Elevation’s top section: fetch the single latest video (e.g. `maxResults: 1`) and show it in a hero-style block with “Watch latest” and “Watch full experience” (or “View on YouTube”) buttons. The current “Current Series” block can stay or be replaced by this.

---

## Checklist for “fully functional” sermons (YouTube)

- [ ] Set `YOUTUBE_API_KEY` and `YOUTUBE_CHANNEL_ID` in `.env.local` (and production).
- [ ] Wire search: when user searches, call YouTube search API and display results (with optional debounce).
- [ ] Wire sort: newest / oldest / most popular applied to the current list (client-side).
- [ ] (Optional) Sermon detail page `/sermons/[id]` with embed and metadata.
- [ ] (Optional) “Load more” with `pageToken` in API and front end.
- [ ] (Optional) Featured “latest” section at top with single latest video.

---

## Quick test

1. Add valid `YOUTUBE_API_KEY` and `YOUTUBE_CHANNEL_ID` to `.env.local`.
2. Restart dev server.
3. Open `/sermons` – “Latest Sermons” should show real YouTube thumbnails and titles from the channel (or fallback if the key/channel is missing/invalid).
