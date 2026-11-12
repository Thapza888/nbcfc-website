'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { Play, Pause, ChevronRight, ChevronLeft, X, Search, Music2 } from 'lucide-react';
import {
  APPLE_COVER_WIDTHS,
  APPLE_THUMB_WIDTHS,
  artworkFromItunes,
  artworkSrcSet,
  isWorshipReleaseLive,
  WORSHIP_FEATURED_RELEASE,
} from '../../data/worshipCatalog';
import { cldImage, cldSrcSet } from '../../lib/hero-image';
import './WorshipModern.css';

/** Version-only URL — Cloudinary loader applies c_limit + width from `sizes` (no crop/zoom). */
const WORSHIP_HERO_IMAGE =
  'https://res.cloudinary.com/dzqygyvhx/image/upload/v1752497206/1E6A0106_fwvdsz.webp';

/*
  Cover-art delivery.

  Every artwork <img> on this route receives one of two URL families and they
  need different treatment, so the choice is made in one place:

    • Apple Music artwork — `mzstatic` URLs that carry a `WxHbb.jpg` segment.
      `artworkSrcSet` rewrites that segment per width.
    • Cloudinary artwork — the featured release's own cover, and the same cover
      again once it joins the catalog grid. `cldSrcSet` adds the transform.

  The two helpers are mutually exclusive by construction: each returns
  `undefined` for the other's URL family, so `coverSet` always resolves to
  exactly one of them. Anything unrecognised falls through to a bare `src` with
  no srcSet — the same behaviour as before, never a broken candidate list.
*/
const coverSet = (url, widths) => artworkSrcSet(url, widths) ?? cldSrcSet(url, widths);
/** `src` fallback. Cloudinary gets a transform; Apple artwork passes through. */
const coverSrc = (url, width) => cldImage(url, width);

/* Grid cells: `minmax(180px, 1fr)` below 768 (two columns at 375), then
   `minmax(220px, 1fr)` up to the 1400px container (six columns). */
const COVER_WIDTHS = APPLE_COVER_WIDTHS;
/* 48px mini-player and 40px command-palette boxes. */
const THUMB_WIDTHS = APPLE_THUMB_WIDTHS;
const COVER_SIZES = '(max-width: 768px) 46vw, 240px';

function WorshipFeaturedRelease({ release }) {
  if (!release) return null;

  const isLive = isWorshipReleaseLive(release);
  const isUpcoming = release.status === 'upcoming' && !isLive;
  const tagline = isUpcoming ? release.tagline : release.taglineLive || release.tagline;
  const artwork = (
    <img
      src={coverSrc(release.coverUrl, 440)}
      srcSet={coverSet(release.coverUrl, COVER_WIDTHS)}
      /* The box is `width: min(100%, 220px)`, so 220 is the real rendered width
         on every viewport wider than ~260px. Previously this carried no `srcSet`
         and no `sizes`, so the browser found a bare 960px-wide Cloudinary URL
         with `dpr_auto` and downloaded **107 KB** for a 220px square. */
      sizes="220px"
      alt={`${release.title} album artwork`}
      className="worship-featured-release__img"
      width={320}
      height={320}
      /* Stays eager on purpose. `.worship-modern-hero` is `clamp(300px, 50vh,
         600px)` tall, so on a desktop viewport this artwork begins inside the
         first screen and can be the LCP element. The problem was never that it
         was eager — it was that it was 107 KB with nothing to choose from. */
      loading="eager"
      decoding="async"
    />
  );

  return (
    <section className="worship-featured-release" aria-labelledby="worship-featured-release-heading">
      <div className="worship-featured-release__card">
        {isUpcoming ? (
          <div className="worship-featured-release__art">{artwork}</div>
        ) : (
          <a
            href={release.spotify}
            target="_blank"
            rel="noopener noreferrer"
            className="worship-featured-release__art"
            aria-label={`${release.title} by ${release.artist} — listen on Spotify`}
          >
            {artwork}
          </a>
        )}
        <div className="worship-featured-release__body">
          <p className="worship-featured-release__eyebrow">
            <span className="worship-featured-release__badge">
              {isUpcoming ? 'Coming soon' : 'Out'}
            </span>
            {isUpcoming ? `Releases ${release.releaseDateLabel}` : 'Out now'}
          </p>
          <h2 id="worship-featured-release-heading" className="worship-featured-release__title">
            {release.title}
          </h2>
          <p className="worship-featured-release__artist">{release.artist}</p>
          <p className="worship-featured-release__copy">{tagline}</p>
          <div className="worship-featured-release__actions">
            {isUpcoming ? (
              <>
                <span className="worship-featured-release__date" aria-live="polite">
                  Available {release.releaseDateLabel}
                </span>
                <a href="#worship-catalog" className="worship-featured-release__cta worship-featured-release__cta--ghost">
                  Browse our catalog
                </a>
              </>
            ) : (
              <>
                <a
                  href={release.spotify}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="worship-featured-release__cta worship-featured-release__cta--primary"
                >
                  Listen on Spotify
                </a>
                <a
                  href={release.apple}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="worship-featured-release__cta worship-featured-release__cta--ghost"
                >
                  Apple Music
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function WorshipFilterGrid({ tracks, selectedItemId, onItemSelect }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = useMemo(() => ['All', ...new Set(tracks.map((t) => t.category))], [tracks]);

  const filteredTracks = useMemo(() => {
    if (selectedCategory === 'All') return tracks;
    return tracks.filter((t) => t.category === selectedCategory);
  }, [tracks, selectedCategory]);

  if (!tracks.length) {
    return (
      <div className="worship-catalog-loading" aria-live="polite">
        <div className="worship-catalog-loading__grid">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="worship-catalog-skeleton" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="worship-filter-grid">
      <div className="worship-filter-buttons" role="tablist" aria-label="Filter releases">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat}
            className={`worship-filter-btn ${selectedCategory === cat ? 'worship-filter-btn--active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="worship-album-grid">
        {filteredTracks.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`worship-album-card ${selectedItemId === item.id ? 'worship-album-card--selected' : ''}`}
            onClick={() => onItemSelect(item)}
            aria-pressed={selectedItemId === item.id}
          >
            <div className="worship-album-cover-wrap">
              <img
                src={coverSrc(item.coverUrl, 600)}
                srcSet={coverSet(item.coverUrl, COVER_WIDTHS)}
                sizes={COVER_SIZES}
                alt={`${item.title} cover art`}
                className="worship-album-cover"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.style.visibility = 'hidden';
                }}
              />
              <div className="worship-album-overlay">
                <span className="worship-album-play-btn" aria-hidden="true">
                  <Play size={24} fill="currentColor" />
                </span>
              </div>
            </div>
            <div className="worship-album-meta">
              <h3 className="worship-album-title">{item.title}</h3>
              <p className="worship-album-category">
                {item.category} · {item.year}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function WorshipAlbumDetails({
  item,
  activeTrack,
  onTrackSelect,
  onPlayPause,
  onShowLyrics,
  isPlaying,
  loading,
}) {
  if (!item) {
    return (
      <div className="worship-album-details worship-album-details--empty">
        <Music2 size={32} aria-hidden="true" />
        <p>Select a release above to explore tracks and previews.</p>
      </div>
    );
  }

  const trackList = item.tracks || [];
  const isAlbum = item.itemType === 'album' || item.itemType === 'ep' || item.category === 'Live';

  return (
    <section className="worship-album-details" aria-labelledby="worship-now-playing-heading">
      <div className="worship-album-details-head">
        <img
          src={coverSrc(item.coverUrl, 400)}
          srcSet={coverSet(item.coverUrl, COVER_WIDTHS)}
          /* `.worship-album-details-head` is `200px 1fr`, and collapses to a
             single column at 900px — so on a phone this cover is full width. */
          sizes="(max-width: 900px) 100vw, 200px"
          alt={`${item.title} cover art`}
          className="worship-album-details-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="worship-album-details-copy">
          <span className="worship-album-details-label">{item.category}</span>
          <h2 id="worship-now-playing-heading" className="worship-album-details-title">
            {item.title}
          </h2>
          <p className="worship-album-details-subtitle">
            {item.artist || 'NBCFC Worship'} · {item.year}
          </p>
          <div className="worship-album-details-actions">
            <button type="button" className="worship-album-details-play" onClick={onPlayPause}>
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              {isPlaying ? 'Pause preview' : 'Play preview'}
            </button>
            {item.lyrics && (
              <button type="button" className="worship-album-link worship-album-link--ghost" onClick={onShowLyrics}>
                Lyrics
              </button>
            )}
            <a href={item.spotify} target="_blank" rel="noopener noreferrer" className="worship-album-link worship-album-link--ghost">
              Spotify
            </a>
            <a href={item.apple} target="_blank" rel="noopener noreferrer" className="worship-album-link worship-album-link--ghost">
              Apple Music
            </a>
          </div>
        </div>
      </div>

      <div className="worship-album-details-tracklist">
        <div className="worship-album-details-tracklist-header">
          <h3>{isAlbum ? `Tracks${trackList.length ? ` (${trackList.length})` : ''}` : 'Single'}</h3>
          {loading && <span className="worship-album-details-loading">Loading track list…</span>}
        </div>
        {trackList.length > 0 ? (
          trackList.map((track, index) => (
            <button
              key={track.id}
              type="button"
              className={`worship-track-item ${activeTrack?.id === track.id ? 'worship-track-item--active' : ''}`}
              onClick={() => onTrackSelect(track)}
            >
              <span className="worship-track-item-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="worship-track-item-main">
                <span className="worship-track-item-title">{track.title}</span>
                {track.previewUrl && <span className="worship-track-item-badge">Preview</span>}
              </span>
              <span className="worship-track-item-meta">{track.duration || '—'}</span>
            </button>
          ))
        ) : (
          <p className="worship-album-details-empty">
            {loading ? 'Fetching the track list from Apple Music…' : 'Track list unavailable — use Play preview or open on Apple Music.'}
          </p>
        )}
      </div>
    </section>
  );
}

const VISUALIZER_BAR_COUNT = 28;

function BarVisualizer() {
  const barsRef = useRef([]);

  useEffect(() => {
    let frameId;

    const tick = () => {
      frameId = requestAnimationFrame(tick);
      const playing = window.WorshipEngine?.isPlaying?.();
      const analyser = window.WorshipEngine?._analyserNode;

      if (playing && analyser) {
        try {
          const bufferLength = analyser.frequencyBinCount;
          const data = new Uint8Array(bufferLength);
          analyser.getByteFrequencyData(data);
          for (let i = 0; i < VISUALIZER_BAR_COUNT; i++) {
            const idx = Math.floor((i / VISUALIZER_BAR_COUNT) * bufferLength * 0.65);
            const level = data[idx] / 255;
            const bar = barsRef.current[i];
            if (bar) bar.style.setProperty('--bar-level', String(Math.max(0.12, level)));
          }
          return;
        } catch {
          /* idle motion below */
        }
      }

      const t = Date.now() / 1000;
      for (let i = 0; i < VISUALIZER_BAR_COUNT; i++) {
        const bar = barsRef.current[i];
        if (bar) {
          const idle = 0.14 + Math.abs(Math.sin(t * 2.2 + i * 0.38)) * 0.22;
          bar.style.setProperty('--bar-level', String(idle));
        }
      }
    };

    tick();
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <div className="worship-visualizer-bars" aria-hidden="true">
      {Array.from({ length: VISUALIZER_BAR_COUNT }, (_, i) => (
        <span
          key={i}
          ref={(el) => {
            barsRef.current[i] = el;
          }}
          className="worship-visualizer-bar"
        />
      ))}
    </div>
  );
}

function FloatingPlayer({ activeTrack, isPlaying, onPlayPause, onPrev, onNext, hasPrev, hasNext }) {
  if (!activeTrack) return null;

  return (
    <div className="worship-floating-player" role="region" aria-label="Now playing">
      <div className="worship-player-visualizer">
        <BarVisualizer />
      </div>
      <div className="worship-player-controls">
        <div className="worship-player-track-info">
          <img
            src={coverSrc(activeTrack.coverUrl, 160)}
            srcSet={coverSet(activeTrack.coverUrl, THUMB_WIDTHS)}
            sizes="48px"
            alt=""
            className="worship-player-cover-mini"
            loading="lazy"
            decoding="async"
          />
          <div className="worship-player-text">
            <span className="worship-player-title">{activeTrack.title}</span>
            <span className="worship-player-meta">
              {activeTrack.artist || 'NBCFC Worship'}
              {activeTrack.album ? ` · ${activeTrack.album}` : ''}
            </span>
          </div>
        </div>
        <div className="worship-player-buttons">
          <button type="button" className="worship-player-btn" title="Previous track" onClick={onPrev} disabled={!hasPrev}>
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="worship-player-btn worship-player-btn--play"
            onClick={onPlayPause}
            title={isPlaying ? 'Pause' : 'Play'}
            aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
          </button>
          <button type="button" className="worship-player-btn" title="Next track" onClick={onNext} disabled={!hasNext}>
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="worship-player-links">
          {activeTrack.spotify && (
            <a href={activeTrack.spotify} target="_blank" rel="noopener noreferrer" className="worship-player-link">
              Spotify
            </a>
          )}
          {activeTrack.apple && (
            <a href={activeTrack.apple} target="_blank" rel="noopener noreferrer" className="worship-player-link">
              Apple
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function LyricsPanel({ track, onClose }) {
  if (!track) return null;

  return (
    <>
      <div className="worship-lyrics-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="worship-lyrics-panel" role="dialog" aria-labelledby="worship-lyrics-title">
        <div className="worship-lyrics-header">
          <h2 id="worship-lyrics-title" className="worship-lyrics-title">
            {track.title}
          </h2>
          <button type="button" className="worship-lyrics-close" onClick={onClose} aria-label="Close lyrics">
            <X size={24} />
          </button>
        </div>
        <div className="worship-lyrics-content">
          <div className="worship-lyrics-cover-wrap">
            <img
              src={coverSrc(track.coverUrl, 440)}
              srcSet={coverSet(track.coverUrl, COVER_WIDTHS)}
              /* `.worship-lyrics-panel` is `min(500px, 90vw)`. */
              sizes="(max-width: 556px) 90vw, 450px"
              alt=""
              className="worship-lyrics-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="worship-lyrics-meta">
            <span className="worship-lyrics-category">{track.category || track.album}</span>
            {track.year && <span className="worship-lyrics-year">{track.year}</span>}
          </div>
          <div className="worship-lyrics-streaming">
            {track.spotify && (
              <a href={track.spotify} target="_blank" rel="noopener noreferrer" className="worship-stream-link worship-stream-link--spotify">
                Listen on Spotify
              </a>
            )}
            {track.apple && (
              <a href={track.apple} target="_blank" rel="noopener noreferrer" className="worship-stream-link worship-stream-link--apple">
                Listen on Apple Music
              </a>
            )}
          </div>
          <div className="worship-lyrics-text">
            <h3 className="worship-lyrics-heading">Lyrics</h3>
            <p className="worship-lyrics-body">{track.lyrics || 'Lyrics not available for this release yet.'}</p>
          </div>
        </div>
      </div>
    </>
  );
}

function CommandPalette({ entries, onSelectEntry, onClose }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const filtered = entries.filter(
    (entry) =>
      entry.title.toLowerCase().includes(search.toLowerCase()) ||
      (entry.subtitle || '').toLowerCase().includes(search.toLowerCase())
  );

  if (!open) return null;

  return (
    <>
      <div className="worship-cmd-backdrop" onClick={() => { setOpen(false); onClose?.(); }} />
      <div className="worship-cmd-palette" role="dialog" aria-label="Search worship catalog">
        <div className="worship-cmd-input-wrap">
          <Search size={20} className="worship-cmd-input-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            placeholder="Search releases and tracks… (⌘K)"
            className="worship-cmd-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="worship-cmd-results">
          {filtered.length > 0 ? (
            filtered.map((entry) => (
              <button
                key={entry.key}
                type="button"
                className="worship-cmd-result"
                onClick={() => {
                  onSelectEntry(entry);
                  setOpen(false);
                  setSearch('');
                }}
              >
                <img
                  src={coverSrc(entry.coverUrl, 160)}
                  srcSet={coverSet(entry.coverUrl, THUMB_WIDTHS)}
                  sizes="40px"
                  alt=""
                  className="worship-cmd-result-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="worship-cmd-result-info">
                  <span className="worship-cmd-result-title">{entry.title}</span>
                  <span className="worship-cmd-result-category">{entry.subtitle}</span>
                </div>
              </button>
            ))
          ) : (
            <div className="worship-cmd-empty">No results found</div>
          )}
        </div>
        <div className="worship-cmd-hint">
          Press <kbd>Esc</kbd> to close
        </div>
      </div>
    </>
  );
}

/**
 * `catalog` defaulted to `[]`, which made TypeScript infer `never[]` and reject
 * the real catalogue. `worshipCatalog.js` is untyped, so the entry shape is the
 * loose record the engine itself consumes.
 *
 * @param {{ catalog?: Array<Record<string, any>> }} props
 */
export default function WorshipModern({ catalog: sourceCatalog = [] }) {
  const createSingleTrack = (item) => ({
    id: `single-${item.id}`,
    title: item.title,
    artist: item.artist || 'NBCFC Worship',
    album: item.title,
    coverUrl: item.coverUrl,
    category: item.category,
    year: item.year,
    previewQuery: `${item.title} ${item.artist || 'NBCFC Worship'}`,
    spotify: item.spotify,
    apple: item.apple,
    lyrics: item.lyrics,
    chordHz: item.chordHz,
    duration: 'Preview',
    itemType: 'track',
    parentId: item.id,
  });

  const prepareCatalog = (items) =>
    items.map((item) =>
      item.itemType === 'single' ? { ...item, tracks: [createSingleTrack(item)] } : { ...item }
    );

  const preparedCatalog = useMemo(() => prepareCatalog(sourceCatalog), [sourceCatalog]);

  const [catalog, setCatalog] = useState(preparedCatalog);
  const [selectedItem, setSelectedItem] = useState(() => preparedCatalog[0] || null);
  const [activeTrack, setActiveTrack] = useState(() => {
    const first = preparedCatalog[0];
    if (!first) return null;
    return first.tracks?.[0] || createSingleTrack(first);
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);
  const detailsRef = useRef(null);

  const buildTrackFromItunes = (entry, item, albumCoverUrl, index) => ({
    id: entry.trackId,
    trackNumber: entry.trackNumber ?? index + 1,
    title: entry.trackName,
    artist: entry.artistName,
    album: entry.collectionName || item.title,
    coverUrl: albumCoverUrl,
    previewUrl: entry.previewUrl || null,
    previewQuery: `${entry.trackName} ${entry.artistName}`,
    spotify: item.spotify,
    apple: entry.trackViewUrl || item.apple,
    duration: entry.trackTimeMillis
      ? `${Math.floor(entry.trackTimeMillis / 60000)}:${String(Math.floor((entry.trackTimeMillis % 60000) / 1000)).padStart(2, '0')}`
      : 'Preview',
    lyrics: item.lyrics,
    chordHz: item.chordHz,
    category: item.category,
    year: item.year,
    itemType: 'track',
    parentId: item.id,
  });

  const fetchItunesProxy = async (path) => {
    const response = await fetch(`/api/itunes?path=${encodeURIComponent(path)}`);
    if (!response.ok) return null;
    return response.json();
  };

  const extractAppleCollectionId = (url) => {
    if (!url) return null;
    const match = url.match(/\/(\d+)(?:\?|$)/);
    return match ? match[1] : null;
  };

  const hydrateAlbumDetails = async (item) => {
    if (!item || item.itemType === 'single' || item.tracks?.length > 0) return item;
    setDetailsLoading(true);

    try {
      const collectionId = item.appleCollectionId || extractAppleCollectionId(item.apple);
      if (!collectionId) return item;

      const lookupData = await fetchItunesProxy(`/lookup?id=${collectionId}&entity=song&country=za`);
      const results = lookupData?.results || [];
      const collection = results.find((entry) => entry.wrapperType === 'collection') || results[0];
      const albumCoverUrl = artworkFromItunes(collection?.artworkUrl100) || item.coverUrl;

      const trackList = results
        .filter((entry) => entry.wrapperType === 'track')
        .sort((a, b) => (a.trackNumber || 0) - (b.trackNumber || 0))
        .map((entry, index) => buildTrackFromItunes(entry, item, albumCoverUrl, index));

      const updatedItem = {
        ...item,
        coverUrl: albumCoverUrl,
        tracks: trackList.length > 0 ? trackList : [createSingleTrack(item)],
      };

      setCatalog((prev) => prev.map((entry) => (entry.id === updatedItem.id ? updatedItem : entry)));
      setSelectedItem((prev) => (prev?.id === updatedItem.id ? updatedItem : prev));
      setActiveTrack((prev) =>
        prev?.parentId === updatedItem.id || prev?.id === `single-${updatedItem.id}` ? updatedItem.tracks[0] : prev
      );
      window.WorshipEngine?.setActiveTrack?.(updatedItem.tracks[0]);

      return updatedItem;
    } catch (e) {
      return item;
    } finally {
      setDetailsLoading(false);
    }
  };

  useEffect(() => {
    setCatalog(preparedCatalog);
    setSelectedItem(preparedCatalog[0] || null);

    const first = preparedCatalog[0];
    if (!first) return;

    const fallback = first.tracks?.[0] || createSingleTrack(first);
    setActiveTrack(fallback);
    window.WorshipEngine?.setActiveTrack?.(fallback);
  }, [preparedCatalog]);

  useEffect(() => {
    let alive = true;
    const first = preparedCatalog[0];

    if (!first || first.itemType === 'single') return;

    (async () => {
      await hydrateAlbumDetails(first);
      if (!alive) return;
    })();

    return () => {
      alive = false;
    };
  }, [preparedCatalog]);

  const handleItemSelect = async (item) => {
    const fromCatalog = catalog.find((entry) => entry.id === item.id) || item;
    const current =
      fromCatalog.itemType === 'single'
        ? { ...fromCatalog, tracks: fromCatalog.tracks || [createSingleTrack(fromCatalog)] }
        : fromCatalog;

    setSelectedItem(current);
    setIsPlaying(false);
    setShowLyrics(false);
    window.WorshipEngine?.stopPlayback?.();
    window.WorshipEngine?.stopSynth?.();

    detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    if (current.itemType === 'single') {
      setActiveTrack(current.tracks[0]);
      window.WorshipEngine?.setActiveTrack?.(current.tracks[0]);
      return;
    }

    if (current.tracks?.length) {
      setActiveTrack(current.tracks[0]);
      window.WorshipEngine?.setActiveTrack?.(current.tracks[0]);
      return;
    }

    if (!current.tracks?.length) {
      const updated = await hydrateAlbumDetails(current);
      if (updated?.tracks?.length) {
        setActiveTrack(updated.tracks[0]);
        window.WorshipEngine?.setActiveTrack?.(updated.tracks[0]);
        return;
      }
    }

    const fallbackTrack = createSingleTrack(current);
    setActiveTrack(fallbackTrack);
    window.WorshipEngine?.setActiveTrack?.(fallbackTrack);
  };

  const handleTrackSelect = (track) => {
    setActiveTrack(track);
    window.WorshipEngine?.setActiveTrack?.(track);
    setIsPlaying(false);
    setShowLyrics(false);
    window.WorshipEngine?.stopPlayback?.();
    window.WorshipEngine?.stopSynth?.();
  };

  const handlePlayPause = async () => {
    if (!activeTrack) return;

    if (isPlaying) {
      window.WorshipEngine?.stopPlayback?.();
      window.WorshipEngine?.stopSynth?.();
      setIsPlaying(false);
    } else {
      await window.WorshipEngine?.playTrack?.(activeTrack);
      setIsPlaying(window.WorshipEngine?.isPlaying?.() ?? true);
    }
  };

  const flatTracks = useMemo(() => {
    const rows = [];
    catalog.forEach((item) => {
      (item.tracks || [createSingleTrack(item)]).forEach((track) => {
        rows.push(track);
      });
    });
    return rows;
  }, [catalog]);

  const activeTrackIndex = flatTracks.findIndex((track) => track.id === activeTrack?.id);
  const hasPrev = activeTrackIndex > 0;
  const hasNext = activeTrackIndex >= 0 && activeTrackIndex < flatTracks.length - 1;

  const searchEntries = useMemo(() => {
    const entries = [];
    catalog.forEach((item) => {
      entries.push({
        key: `item-${item.id}`,
        type: 'item',
        item,
        title: item.title,
        subtitle: `${item.category} · ${item.year}`,
        coverUrl: item.coverUrl,
      });
      (item.tracks || []).forEach((track) => {
        entries.push({
          key: `track-${track.id}`,
          type: 'track',
          item,
          track,
          title: track.title,
          subtitle: `${item.title} · ${track.duration || 'Track'}`,
          coverUrl: track.coverUrl || item.coverUrl,
        });
      });
    });
    return entries;
  }, [catalog]);

  const handleSearchSelect = async (entry) => {
    if (entry.type === 'item') {
      await handleItemSelect(entry.item);
      return;
    }
    await handleItemSelect(entry.item);
    handleTrackSelect(entry.track);
  };

  const goToRelativeTrack = (offset) => {
    const next = flatTracks[activeTrackIndex + offset];
    if (!next) return;
    const parent = catalog.find((item) => item.id === next.parentId);
    if (parent && selectedItem?.id !== parent.id) {
      setSelectedItem(parent);
    }
    handleTrackSelect(next);
  };

  return (
    <div className="worship-modern">
      <section className="worship-modern-hero">
        <div className="worship-modern-hero-bg">
          <Image
            src={WORSHIP_HERO_IMAGE}
            alt="NBCFC Worship — congregation worshipping together"
            fill
            priority
            /* `100vw` because this is a `fill` image inside `.worship-modern-hero-bg`,
               which is `inset: 0` on a `width: 100%` section — it is exactly the
               viewport wide. The previous string asked for 1920px on a 1280-1536
               viewport and 2560px above that, which over-fetched by design:
               measured on this asset, the 1920 step is 551 KB and 2560 is
               1.07 MB. */
            sizes="100vw"
            /* 85 is not a taste downgrade — it selects `q_auto:good` in the
               Cloudinary loader, which is the same quality every other hero on
               the site already ships (`cldImage`'s default). At 1920 it is
               238 KB against `q_auto:best`'s 551 KB, on an image that sits
               under a dark overlay. */
            quality={85}
            className="worship-modern-hero-img"
          />
          <div className="worship-modern-hero-overlay" />
        </div>
        <div className="worship-modern-hero-content">
          <h1 className="worship-modern-hero-title">NBCFC Worship</h1>
          <p className="worship-modern-hero-subtitle">
            Stream our catalogue, preview tracks, and listen on Spotify or Apple Music.
          </p>
        </div>
      </section>

      <main className="worship-modern-main">
        <div className="worship-modern-container">
          <WorshipFeaturedRelease release={WORSHIP_FEATURED_RELEASE} />

          <section id="worship-catalog" className="worship-modern-section">
            <h2 className="worship-modern-section-title">Discover Our Catalog</h2>
            <WorshipFilterGrid
              tracks={catalog.length > 0 ? catalog : preparedCatalog}
              selectedItemId={selectedItem?.id}
              onItemSelect={handleItemSelect}
            />
          </section>

          <section ref={detailsRef} className="worship-modern-section worship-album-panel">
            <WorshipAlbumDetails
              item={selectedItem}
              activeTrack={activeTrack}
              onTrackSelect={handleTrackSelect}
              onPlayPause={handlePlayPause}
              onShowLyrics={() => setShowLyrics(true)}
              isPlaying={isPlaying}
              loading={detailsLoading}
            />
          </section>
        </div>
      </main>

      <FloatingPlayer
        activeTrack={activeTrack}
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        onPrev={() => goToRelativeTrack(-1)}
        onNext={() => goToRelativeTrack(1)}
        hasPrev={hasPrev}
        hasNext={hasNext}
      />

      {showLyrics && <LyricsPanel track={activeTrack} onClose={() => setShowLyrics(false)} />}

      <CommandPalette entries={searchEntries} onSelectEntry={handleSearchSelect} />
    </div>
  );
}
