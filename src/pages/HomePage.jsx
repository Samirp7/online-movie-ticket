import React, { useState, useEffect } from 'react';
import { MOVIES, COMING_SOON } from '../data/mockCinemaData';
import { syncLiveNepalFeed, fetchMovieTrailerKey } from '../services/cinemaApi';
import MoviePoster from '../components/MoviePoster';

export default function HomePage({ onSelectMovie, onBookMovie, onNavigate, member, onOpenAuth }) {
  const [movies, setMovies] = useState(MOVIES);
  const [comingSoon, setComingSoon] = useState(COMING_SOON);
  const [languageFilter, setLanguageFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [feedSource, setFeedSource] = useState('Live Nepal Multiplex Feed');
  const [trailerMovie, setTrailerMovie] = useState(null);
  const [youtubeTrailerId, setYoutubeTrailerId] = useState(null);

  const handleSync = async (force = false) => {
    setIsSyncing(true);
    const feed = await syncLiveNepalFeed(force);
    setMovies(feed.movies);
    setComingSoon(feed.comingSoon);
    const timeStr = new Date(feed.syncedAt).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    setFeedSource(`${feed.source} • ${timeStr}`);
    setIsSyncing(false);
  };

  useEffect(() => {
    handleSync(false);
  }, []);

  const handleOpenTrailer = async (e, movie) => {
    e.stopPropagation();
    setTrailerMovie(movie);
    setYoutubeTrailerId(null);
    const key = await fetchMovieTrailerKey(movie);
    setYoutubeTrailerId(key);
  };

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

  const featured =
    filteredMovies.find((m) => m.backdrop && m.poster) || filteredMovies[0] || movies[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8 text-white space-y-10">
      {/* Clean Top Status & Member Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800/90 bg-slate-900/75 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 animate-ping rounded-full bg-emerald-400" />
          <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
            {feedSource}
          </span>
          <span className="hidden md:inline text-xs text-slate-400">
            (Infinity Movies • QFX • Big Movies • FCube • iNi)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!member && onOpenAuth && (
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="rounded-xl bg-amber-400 px-3.5 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-amber-300 transition cursor-pointer"
            >
              ★ Register Free (+100 Points)
            </button>
          )}

          <button
            type="button"
            onClick={() => handleSync(true)}
            disabled={isSyncing}
            className="rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-bold text-slate-200 hover:border-indigo-500 transition cursor-pointer"
          >
            {isSyncing ? 'Updating...' : '↻ Refresh'}
          </button>
        </div>
      </div>

      {/* Hero Spotlight */}
      {featured && (
        <div className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-900 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9)]">
          <div className="absolute inset-0">
            <MoviePoster movie={featured} variant="backdrop" className="opacity-45 scale-105" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/50" />
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-6 p-6 sm:p-10">
            <div className="hidden md:block md:col-span-3">
              <div className="aspect-[2/3] w-full overflow-hidden rounded-2xl border-2 border-white/15 shadow-2xl">
                <MoviePoster movie={featured} variant="poster" />
              </div>
            </div>

            <div className="md:col-span-9 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-indigo-600 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider shadow-lg shadow-indigo-600/30">
                  {featured.releaseDate}
                </span>
                <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-md">
                  {featured.language} • {featured.duration}
                </span>
                <span className="rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-1 text-[11px] font-extrabold text-amber-300">
                  ★ {featured.score} / 10
                </span>
                {(featured.formats || []).map((fmt) => (
                  <span
                    key={fmt}
                    className="rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 text-[10px] font-bold text-sky-300 uppercase"
                  >
                    {fmt}
                  </span>
                ))}
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white drop-shadow">
                {featured.title}
              </h1>

              <p className="max-w-2xl text-sm sm:text-base text-slate-200/90 leading-relaxed line-clamp-3">
                {featured.description}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleChooseMovie(featured)}
                  className="rounded-2xl bg-gradient-to-r from-indigo-600 to-sky-500 px-7 py-3.5 text-sm font-extrabold text-white shadow-xl shadow-indigo-600/35 hover:brightness-110 transition cursor-pointer"
                >
                  Book Tickets & 3D Seat →
                </button>

                <button
                  type="button"
                  onClick={(e) => handleOpenTrailer(e, featured)}
                  className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-md hover:bg-white/20 transition cursor-pointer"
                >
                  ▶ Watch Official Trailer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search & Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight">Now Showing in Nepal</h2>
          <p className="text-xs text-slate-400">
            Infinity Movies • QFX • Big Movies • FCube • iNi • One Cinemas
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search movie or genre..."
            className="rounded-xl border border-slate-700/90 bg-slate-900/90 px-3.5 py-2 text-xs text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
          />

          {['All', 'Nepali', 'Hindi', 'English'].map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLanguageFilter(lang)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                languageFilter === lang
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-600'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      {/* 2:3 Theatrical Movie Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
        {filteredMovies.map((movie) => (
          <div
            key={movie.id}
            onClick={() => handleChooseMovie(movie)}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/70 shadow-xl hover:border-indigo-400/70 hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
          >
            <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-950">
              <MoviePoster
                movie={movie}
                variant="poster"
                className="group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

              <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                <span className="rounded-lg bg-black/75 px-2.5 py-1 text-[10px] font-extrabold text-white backdrop-blur-md border border-white/10">
                  {movie.language}
                </span>
                {movie.isNewRelease && (
                  <span className="rounded-lg bg-rose-600 px-2 py-1 text-[10px] font-extrabold text-white uppercase shadow">
                    New
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={(e) => handleOpenTrailer(e, movie)}
                title="Watch Trailer"
                className="absolute top-2.5 right-2.5 rounded-full bg-black/75 p-2 text-[10px] font-bold text-white backdrop-blur-md border border-white/15 hover:bg-indigo-600 transition cursor-pointer"
              >
                ▶
              </button>

              <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between">
                <span className="rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-bold text-sky-300 backdrop-blur-sm">
                  {movie.formats?.[0] || 'Dolby Atmos'}
                </span>
                <span className="rounded-md bg-black/80 px-2 py-0.5 text-xs font-extrabold text-amber-300">
                  ★ {movie.score}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="line-clamp-1 text-sm sm:text-base font-extrabold text-white group-hover:text-indigo-300 transition">
                  {movie.title}
                </h3>
                <p className="mt-1 line-clamp-1 text-xs text-slate-400">
                  {movie.genre} • {movie.duration}
                </p>
              </div>

              <button
                type="button"
                className="mt-3.5 w-full rounded-xl bg-indigo-600/90 py-2.5 text-xs font-extrabold text-white group-hover:bg-indigo-500 shadow-md transition"
              >
                Book & 3D Seat View
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upcoming Releases Section */}
      <div className="space-y-4 pt-6 border-t border-slate-800/80">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black tracking-tight">Upcoming Releases in Nepal</h2>
          <span className="text-xs text-slate-400">Advance Booking Opening Soon</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {comingSoon.map((item) => (
            <div
              key={item.id}
              onClick={(e) => handleOpenTrailer(e, item)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 hover:border-slate-600 transition"
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-950">
                <MoviePoster
                  movie={item}
                  variant="poster"
                  className="group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2.5 left-2.5 rounded-lg bg-indigo-600/95 px-2.5 py-1 text-[10px] font-extrabold text-white shadow">
                  {item.releaseDate}
                </span>
              </div>
              <div className="p-3.5">
                <h3 className="line-clamp-1 text-sm font-extrabold text-white">{item.title}</h3>
                <p className="mt-1 line-clamp-1 text-xs text-slate-400">
                  {item.language} • {item.genre}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Official Trailer & Movie Details Modal */}
      {trailerMovie && (
        <div
          onClick={() => setTrailerMovie(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
              <h3 className="text-base font-extrabold text-white">
                {trailerMovie.title} — Official Preview
              </h3>
              <button
                type="button"
                onClick={() => setTrailerMovie(null)}
                className="rounded-full bg-slate-800 px-2.5 py-1 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            {youtubeTrailerId ? (
              <div className="aspect-video w-full bg-black">
                <iframe
                  title={`${trailerMovie.title} Trailer`}
                  src={`https://www.youtube.com/embed/${youtubeTrailerId}?autoplay=1`}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            ) : (
              <div className="p-6 text-center space-y-4">
                <p className="text-sm text-slate-300">{trailerMovie.description}</p>
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                    `${trailerMovie.title} official trailer`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block rounded-xl bg-rose-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-rose-500 transition"
                >
                  ▶ Open Official Trailer on YouTube ↗
                </a>
              </div>
            )}

            <div className="flex items-center justify-between bg-slate-950 px-5 py-3.5">
              <span className="text-xs text-slate-400">
                {trailerMovie.language} • {trailerMovie.duration} • {trailerMovie.rating}
              </span>
              <button
                type="button"
                onClick={() => {
                  const target = trailerMovie;
                  setTrailerMovie(null);
                  handleChooseMovie(target);
                }}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-indigo-500 transition cursor-pointer"
              >
                Book Tickets Now →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}