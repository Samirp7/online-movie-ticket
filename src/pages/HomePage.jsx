import React, { useState, useEffect } from 'react';
import { MOVIES, COMING_SOON, buildPosterDataUri } from '../data/mockCinemaData';
import { syncLiveNepalFeed } from '../services/cinemaApi';

export default function HomePage({ onSelectMovie, onBookMovie, onNavigate }) {
  const [movies, setMovies] = useState(MOVIES);
  const [comingSoon, setComingSoon] = useState(COMING_SOON);
  const [languageFilter, setLanguageFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncedLabel, setLastSyncedLabel] = useState('Live Nepal Multiplex Feed');

  const handleSync = async (force = false) => {
    setIsSyncing(true);
    const feed = await syncLiveNepalFeed(force);
    setMovies(feed.movies);
    setComingSoon(feed.comingSoon);
    const timeStr = new Date(feed.syncedAt).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    setLastSyncedLabel(`Synced with Nepal Cinemas • ${timeStr}`);
    setIsSyncing(false);
  };

  useEffect(() => {
    handleSync(false);
  }, []);

  const handleChooseMovie = (movie) => {
    if (typeof onBookMovie === 'function') {
      onBookMovie(movie);
    } else if (typeof onSelectMovie === 'function') {
      onSelectMovie(movie);
    } else if (typeof onNavigate === 'function') {
      onNavigate('booking', movie);
    }
  };

  const filteredMovies = movies.filter((m) => {
    const matchesLang =
      languageFilter === 'All' ||
      m.language.toLowerCase().includes(languageFilter.toLowerCase());
    const matchesSearch =
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.genre.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLang && matchesSearch;
  });

  const featured = filteredMovies[0] || movies[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 text-white space-y-10">
      {/* Live Nepal Cinema Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 animate-ping rounded-full bg-emerald-400" />
          <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
            {lastSyncedLabel}
          </span>
          <span className="hidden sm:inline text-xs text-slate-400">
            (QFX • FCube • Big Movies • INI • One Cinemas)
          </span>
        </div>

        <button
          type="button"
          onClick={() => handleSync(true)}
          disabled={isSyncing}
          className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25 transition cursor-pointer"
        >
          {isSyncing ? 'Syncing Shows...' : '↻ Sync Live Shows'}
        </button>
      </div>

      {/* Hero Spotlight Banner */}
      {featured && (
        <div className="relative h-80 sm:h-96 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">
          <img
            src={featured.backdrop || featured.poster}
            alt={featured.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src =
                featured.fallbackPoster || buildPosterDataUri(featured.title, featured.genre);
            }}
            className="block h-full w-full object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

          <div className="absolute bottom-0 inset-x-0 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="rounded-full bg-indigo-600 px-3 py-0.5 text-[11px] font-extrabold uppercase">
                  {featured.releaseDate}
                </span>
                <span className="rounded-full bg-slate-800/90 px-2.5 py-0.5 text-[11px] font-semibold text-slate-200">
                  {featured.language} • {featured.duration}
                </span>
                <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                  ★ {featured.score}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {featured.title}
              </h1>
              <p className="mt-2 line-clamp-2 text-sm text-slate-200">{featured.description}</p>
            </div>

            <button
              type="button"
              onClick={() => handleChooseMovie(featured)}
              className="shrink-0 rounded-2xl bg-indigo-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-xl shadow-indigo-600/35 hover:bg-indigo-500 transition cursor-pointer"
            >
              Book Tickets & 3D View →
            </button>
          </div>
        </div>
      )}

      {/* Search & Language Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold">Now Showing in Nepal</h2>
          <p className="text-xs text-slate-400">
            Select any movie to preview 3D hall seats across Kathmandu, Pokhara & Chitwan
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search movie or genre..."
            className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
          />

          {['All', 'Nepali', 'Hindi', 'English'].map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLanguageFilter(lang)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                languageFilter === lang
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      {/* Now Showing Movie Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredMovies.map((movie) => (
          <div
            key={movie.id}
            onClick={() => handleChooseMovie(movie)}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 shadow-lg hover:border-indigo-500/60 hover:-translate-y-1 transition-all duration-200 flex flex-col"
          >
            <div className="relative h-80 w-full overflow-hidden bg-slate-950">
              <img
                src={movie.poster}
                alt={movie.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    movie.fallbackPoster ||
                    buildPosterDataUri(movie.title, `${movie.language} • ${movie.genre}`);
                }}
                className="block h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/90 to-transparent" />
              <div className="absolute top-3 left-3 flex gap-1.5">
                <span className="rounded-lg bg-black/75 px-2.5 py-1 text-[11px] font-extrabold text-white backdrop-blur-sm">
                  {movie.language}
                </span>
                {movie.isNewRelease && (
                  <span className="rounded-lg bg-rose-600 px-2 py-1 text-[10px] font-extrabold text-white uppercase">
                    New
                  </span>
                )}
              </div>
              <span className="absolute bottom-3 right-3 rounded-lg bg-black/80 px-2 py-1 text-xs font-bold text-amber-300">
                ★ {movie.score}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-base font-extrabold text-white group-hover:text-indigo-300 transition">
                  {movie.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {movie.genre} • {movie.duration}
                </p>
              </div>

              <button
                type="button"
                className="mt-4 w-full rounded-xl bg-indigo-600/90 py-2.5 text-xs font-extrabold text-white group-hover:bg-indigo-500 transition"
              >
                Select Hall & 3D Seat
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Coming Soon Section */}
      <div className="space-y-4 pt-4 border-t border-slate-800/80">
        <h2 className="text-xl font-extrabold">Upcoming Releases in Nepal</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {comingSoon.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60"
            >
              <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                <img
                  src={item.backdrop || item.poster}
                  alt={item.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      item.fallbackPoster || buildPosterDataUri(item.title, item.releaseDate);
                  }}
                  className="block h-full w-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white">
                  {item.releaseDate}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-extrabold text-white">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-400">
                  {item.language} • {item.genre}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}