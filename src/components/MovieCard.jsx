import React from 'react';
import { Clock, Star, Eye, Bell, Check } from 'lucide-react';

export function MoviePosterArt({ movie }) {
  const { theme, accent = '#38bdf8', secondary = '#818cf8', title } = movie;

  return (
    <svg
      viewBox="0 0 300 420"
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      aria-label={`${title} poster artwork`}
    >
      <defs>
        <linearGradient id={`bg-${movie.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#090d16" />
          <stop offset="55%" stopColor={secondary} stopOpacity="0.35" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
        <radialGradient id={`glow-${movie.id}`} cx="50%" cy="38%" r="52%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.65" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="300" height="420" fill={`url(#bg-${movie.id})`} />
      <circle cx="150" cy="160" r="145" fill={`url(#glow-${movie.id})`} />

      {theme === 'scifi' && (
        <g>
          <circle cx="150" cy="165" r="54" fill="#030712" stroke={accent} strokeWidth="2.5" />
          <ellipse
            cx="150"
            cy="165"
            rx="115"
            ry="24"
            fill="none"
            stroke={accent}
            strokeWidth="3"
            transform="rotate(-14 150 165)"
          />
          <ellipse
            cx="150"
            cy="165"
            rx="92"
            ry="16"
            fill="none"
            stroke="#e0f2fe"
            strokeOpacity="0.7"
            strokeWidth="1.2"
            transform="rotate(-14 150 165)"
          />
        </g>
      )}

      {theme === 'cyberpunk' && (
        <g>
          <rect x="45" y="130" width="38" height="170" fill="#0f172a" stroke={accent} strokeWidth="1.5" />
          <rect x="95" y="95" width="48" height="205" fill="#0f172a" stroke={secondary} strokeWidth="1.5" />
          <rect x="155" y="115" width="44" height="185" fill="#0f172a" stroke={accent} strokeWidth="1.5" />
          <rect x="210" y="145" width="42" height="155" fill="#0f172a" stroke={secondary} strokeWidth="1.5" />
          <line x1="25" y1="255" x2="275" y2="255" stroke={accent} strokeWidth="2" />
        </g>
      )}

      {theme === 'noir' && (
        <g>
          <polygon points="150,40 60,310 240,310" fill={accent} fillOpacity="0.14" />
          <circle cx="150" cy="155" r="46" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="6 4" />
          <line x1="70" y1="230" x2="230" y2="120" stroke="#fef3c7" strokeOpacity="0.45" strokeWidth="1.5" />
        </g>
      )}

      {theme === 'ocean' && (
        <g>
          <path d="M0,210 Q75,180 150,210 T300,210 L300,420 L0,420 Z" fill={secondary} fillOpacity="0.35" />
          <path d="M0,245 Q75,220 150,245 T300,245 L300,420 L0,420 Z" fill={accent} fillOpacity="0.28" />
          <circle cx="150" cy="145" r="34" fill="none" stroke={accent} strokeWidth="2.5" />
        </g>
      )}

      {theme === 'romance' && (
        <g>
          <circle cx="150" cy="165" r="58" fill={accent} fillOpacity="0.45" />
          <path d="M0,240 Q150,205 300,240 L300,420 L0,420 Z" fill="#1e1b4b" fillOpacity="0.7" />
        </g>
      )}

      {theme === 'animation' && (
        <g>
          <circle cx="150" cy="155" r="52" fill="none" stroke={accent} strokeWidth="2.5" />
          <circle cx="150" cy="155" r="34" fill="none" stroke={secondary} strokeWidth="2" />
          <polygon points="150,82 158,104 180,104 162,118 168,140 150,126 132,140 138,118 120,104 142,104" fill="#fde68a" />
        </g>
      )}

      {/* Subtle star particles */}
      <circle cx="52" cy="64" r="1.6" fill="#fff" fillOpacity="0.7" />
      <circle cx="244" cy="78" r="2" fill="#fff" fillOpacity="0.6" />
      <circle cx="218" cy="52" r="1.3" fill="#fff" fillOpacity="0.5" />
      <circle cx="76" cy="112" r="1.4" fill="#fff" fillOpacity="0.5" />

      <rect x="0" y="275" width="300" height="145" fill="url(#fade-bottom)" />
      <defs>
        <linearGradient id="fade-bottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#020617" stopOpacity="0" />
          <stop offset="100%" stopColor="#020617" stopOpacity="0.96" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function MovieCard({
  movie,
  onSelectMovie,
  isComingSoon = false,
  isNotified = false,
  onToggleNotify,
}) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/75 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-amber-500/10">
      {/* Poster Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-950">
        <MoviePosterArt movie={movie} />

        {/* Top Badges */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
          <span className="rounded-lg border border-white/15 bg-slate-950/80 px-2.5 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-md">
            {movie.genre}
          </span>
          {!isComingSoon ? (
            <span className="inline-flex items-center gap-1 rounded-lg border border-amber-400/30 bg-slate-950/85 px-2 py-1 text-xs font-bold text-amber-400 backdrop-blur-md">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {movie.score}
            </span>
          ) : (
            <span className="rounded-lg border border-sky-400/30 bg-sky-950/85 px-2.5 py-1 text-[11px] font-semibold text-sky-300 backdrop-blur-md">
              {movie.releaseDate}
            </span>
          )}
        </div>

        {/* Bottom Poster Metadata */}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="line-clamp-1 text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
            {movie.title}
          </h3>
          {!isComingSoon ? (
            <div className="mt-1 flex items-center gap-2 text-xs text-slate-300">
              <span className="rounded border border-slate-700 bg-slate-900/90 px-1.5 py-0.5 text-[10px] font-bold">
                {movie.rating}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-400">
                <Clock className="h-3 w-3" /> {movie.duration}
              </span>
            </div>
          ) : (
            <p className="mt-1 text-xs text-slate-400">Dir. {movie.director}</p>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-1 flex-col justify-between p-4">
        {!isComingSoon ? (
          <>
            <p className="line-clamp-2 text-xs leading-relaxed text-slate-400">{movie.synopsis}</p>
            <button
              type="button"
              onClick={() => onSelectMovie(movie)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:from-amber-400 hover:to-orange-400 sm:text-sm"
            >
              <Eye className="h-4 w-4" />
              Select Seats & View POV
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => onToggleNotify(movie.id)}
            className={`flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
              isNotified
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                : 'border-slate-700 bg-slate-800/80 text-slate-200 hover:border-amber-400/50 hover:text-amber-300'
            }`}
          >
            {isNotified ? (
              <>
                <Check className="h-4 w-4" /> Reminder Set
              </>
            ) : (
              <>
                <Bell className="h-4 w-4" /> Notify Me on Release
              </>
            )}
          </button>
        )}
      </div>
    </article>
  );
}
