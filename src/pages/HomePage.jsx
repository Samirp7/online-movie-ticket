import React, { useState } from 'react';
import { Sparkles, Eye, Play, CalendarDays } from 'lucide-react';
import MovieCard, { MoviePosterArt } from '../components/MovieCard';

const GENRES = ['All', 'Sci-Fi', 'Cyberpunk', 'Thriller', 'Action', 'Drama', 'Animation'];

export default function HomePage({
  nowShowing,
  comingSoon,
  searchQuery,
  onSelectMovie,
}) {
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [notifiedIds, setNotifiedIds] = useState([]);

  const featuredMovie = nowShowing.find((m) => m.featured) || nowShowing[0];

  const filteredMovies = nowShowing.filter((movie) => {
    const matchesGenre = selectedGenre === 'All' || movie.genre === selectedGenre;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      movie.title.toLowerCase().includes(q) ||
      movie.genre.toLowerCase().includes(q) ||
      movie.director.toLowerCase().includes(q);
    return matchesGenre && matchesQuery;
  });

  const handleToggleNotify = (id) => {
    setNotifiedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <main className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6">
      {/* Hero Showcase */}
      {featuredMovie && !searchQuery && (
        <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 shadow-2xl sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                Interactive First-Person Seat-to-Screen Preview
              </div>

              <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
                {featuredMovie.title}
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {featuredMovie.synopsis}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                <span className="rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 font-semibold text-slate-200">
                  {featuredMovie.genre}
                </span>
                <span>{featuredMovie.duration}</span>
                <span>•</span>
                <span>{featuredMovie.language}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectMovie(featuredMovie)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/25 transition hover:from-amber-400 hover:to-orange-400"
                >
                  <Eye className="h-4 w-4" />
                  Book Tickets & Test Seat View
                </button>
              </div>
            </div>

            <div className="mx-auto w-52 overflow-hidden rounded-2xl border border-slate-700/80 shadow-2xl sm:w-60 lg:col-span-4">
              <MoviePosterArt movie={featuredMovie} />
            </div>
          </div>
        </section>
      )}

      {/* Now Showing Section */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Play className="h-5 w-5 fill-amber-400 text-amber-400" />
            <h2 className="text-xl font-extrabold text-white sm:text-2xl">Now Showing</h2>
          </div>

          {/* Genre Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {GENRES.map((genre) => (
              <button
                key={genre}
                type="button"
                onClick={() => setSelectedGenre(genre)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedGenre === genre
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {filteredMovies.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 py-14 text-center">
            <p className="text-sm text-slate-400">No movies matched your filter criteria.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onSelectMovie={onSelectMovie}
              />
            ))}
          </div>
        )}
      </section>

      {/* Coming Soon Section */}
      {!searchQuery && comingSoon.length > 0 && (
        <section className="space-y-6 border-t border-slate-800/80 pt-10">
          <div className="flex items-center gap-2.5">
            <CalendarDays className="h-5 w-5 text-sky-400" />
            <h2 className="text-xl font-extrabold text-white sm:text-2xl">Coming Soon</h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {comingSoon.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isComingSoon
                isNotified={notifiedIds.includes(movie.id)}
                onToggleNotify={handleToggleNotify}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
