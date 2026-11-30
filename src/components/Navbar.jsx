import React from 'react';
import { Film, MapPin, Search, Ticket, Sparkles } from 'lucide-react';

export default function Navbar({
  theaters,
  selectedTheaterId,
  onSelectTheater,
  searchQuery,
  onSearchChange,
  activeView,
  onNavigate,
  bookingsCount,
  isBackendConnected,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 text-slate-950 shadow-lg shadow-amber-500/20 transition-transform group-hover:scale-105">
            <Film className="h-5 w-5 stroke-[2.4]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-extrabold tracking-tight text-white">CineView</span>
              <span className="inline-flex items-center gap-0.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                <Sparkles className="h-2.5 w-2.5" /> 3D POV
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Preview Your Seat Before You Book</p>
          </div>
        </button>

        {/* Theater Location Selector */}
        <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1.5">
          <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
          <select
            aria-label="Select Theater"
            value={selectedTheaterId}
            onChange={(e) => onSelectTheater(e.target.value)}
            className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none sm:text-sm"
          >
            {theaters.map((t) => (
              <option key={t.id} value={t.id} className="bg-slate-900 text-slate-100">
                {t.name}
              </option>
            ))}
          </select>
        </div>

        {/* Search Input (shown on catalog view) */}
        {activeView === 'home' && (
          <div className="relative order-3 w-full sm:order-none sm:w-64 lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search movies, genres, directors..."
              className="w-full rounded-xl border border-slate-800 bg-slate-900/80 py-1.5 pl-9 pr-3 text-sm text-slate-100 placeholder-slate-500 transition focus:border-amber-500/60 focus:outline-none"
            />
          </div>
        )}

        {/* Right Nav Actions */}
        <div className="flex items-center gap-2.5">
          <span
            title={
              isBackendConnected
                ? 'Connected to external REST API'
                : 'Running in Local Mock / Demo Mode (configure VITE_API_BASE_URL for backend)'
            }
            className="hidden items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/70 px-2.5 py-1 text-[11px] text-slate-400 md:inline-flex"
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isBackendConnected ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
            />
            {isBackendConnected ? 'API Live' : 'Demo Mode'}
          </span>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
              activeView === 'home'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
            }`}
          >
            Movies
          </button>

          <button
            type="button"
            onClick={() => onNavigate('bookings')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
              activeView === 'bookings'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'border border-slate-800 bg-slate-900 text-slate-200 hover:border-amber-500/40'
            }`}
          >
            <Ticket className="h-4 w-4" />
            <span>My Bookings</span>
            {bookingsCount > 0 && (
              <span
                className={`ml-0.5 rounded-full px-1.5 py-0.2 text-[11px] font-bold ${
                  activeView === 'bookings'
                    ? 'bg-slate-950 text-amber-400'
                    : 'bg-amber-500 text-slate-950'
                }`}
              >
                {bookingsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
