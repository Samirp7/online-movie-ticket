import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import TicketModal from '../components/TicketModal';

const STORAGE_KEY = 'emovieticket_bookings_v1';

export default function MyBookingsPage({
  onNavigate,
  onBrowseMovies,
  onBack,
  onBookingsChanged,
}) {
  const [bookings, setBookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [activeTicket, setActiveTicket] = useState(null);

  const handleGoHome = () => {
    if (typeof onBrowseMovies === 'function') {
      onBrowseMovies();
    } else if (typeof onNavigate === 'function') {
      onNavigate('home');
    } else if (typeof onBack === 'function') {
      onBack();
    } else {
      window.location.assign('/');
    }
  };

  const handleClearHistory = () => {
    localStorage.removeItem(STORAGE_KEY);
    setBookings([]);
    if (onBookingsChanged) onBookingsChanged();
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 text-white">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">My QR E-Tickets</h1>
          <p className="text-sm text-slate-400">
            Present any QR pass below at the Nepal cinema entrance gate
          </p>
        </div>

        <div className="flex items-center gap-3">
          {bookings.length > 0 && (
            <button
              type="button"
              onClick={handleClearHistory}
              className="rounded-xl border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:border-rose-500 hover:text-rose-300 transition"
            >
              Clear History
            </button>
          )}
          <button
            type="button"
            onClick={handleGoHome}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-500 transition cursor-pointer"
          >
            + Book Another Movie
          </button>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-12 text-center">
          <p className="text-lg font-bold text-slate-200">No booked tickets yet</p>
          <p className="mt-1 text-sm text-slate-400">
            Choose a multiplex in Kathmandu, Lalitpur, Pokhara, or Chitwan to generate your QR pass.
          </p>
          <button
            type="button"
            onClick={handleGoHome}
            className="mt-5 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 cursor-pointer"
          >
            Browse Movies
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {bookings.map((item) => {
            const cinemaName = item.cinemaName || 'QFX Cinemas — Labim Mall';
            const cinemaLocation = item.cinemaLocation || 'Pulchowk, Lalitpur';
            const auditorium = item.auditorium || 'Audi 1';

            const qrValue = JSON.stringify({
              app: 'eMovieTicket Nepal',
              ref: item.bookingId,
              movie: item.movieTitle,
              cinema: cinemaName,
              location: cinemaLocation,
              hall: auditorium,
              seats: item.seats,
              showtime: item.showtime,
            });

            return (
              <div
                key={item.bookingId}
                className="flex items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg hover:border-indigo-500/40 transition"
              >
                <div className="space-y-1.5">
                  <span className="inline-block rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                    {item.bookingId}
                  </span>
                  <h3 className="text-lg font-extrabold text-white">{item.movieTitle}</h3>
                  <p className="text-xs font-semibold text-indigo-300">
                    {cinemaName} • {auditorium}
                  </p>
                  <p className="text-xs text-slate-400">
                    📍 {cinemaLocation} • {item.date} ({item.showtime})
                  </p>
                  <p className="text-xs font-bold text-emerald-300">
                    Seats: {item.seats.join(', ')} • Rs. {Number(item.totalPrice || 0).toLocaleString()}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTicket(item)}
                    className="mt-2 inline-block rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-600 transition cursor-pointer"
                  >
                    Open Full QR Pass
                  </button>
                </div>

                <div
                  onClick={() => setActiveTicket(item)}
                  className="shrink-0 cursor-pointer rounded-xl bg-white p-2.5 shadow hover:scale-105 transition"
                  title="Click to enlarge QR code"
                >
                  <QRCodeSVG value={qrValue} size={96} level="M" marginSize={1} />
                </div>
              </div>
            );
          })}
        </div>
      )}

      <TicketModal booking={activeTicket} onClose={() => setActiveTicket(null)} />
    </div>
  );
}