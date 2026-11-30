import React from 'react';
import { Ticket, Calendar, Clock, MapPin, Armchair, Trash2, QrCode, Film } from 'lucide-react';

export default function MyBookingsPage({
  bookings,
  onViewTicket,
  onCancelBooking,
  onExploreMovies,
}) {
  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-black text-white">
            <Ticket className="h-6 w-6 text-amber-400" /> My Bookings
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Access your digital QR passes or release seats before showtime.
          </p>
        </div>

        <button
          type="button"
          onClick={onExploreMovies}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-bold text-slate-200 transition hover:border-amber-400/50 hover:text-white"
        >
          <Film className="h-4 w-4 text-amber-400" /> Browse Movies
        </button>
      </div>

      {bookings.length === 0 ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 py-16 text-center">
          <Ticket className="mx-auto h-10 w-10 text-slate-600" />
          <h2 className="mt-3 text-base font-bold text-slate-200">No Tickets Booked Yet</h2>
          <p className="mt-1 text-xs text-slate-400">
            Select a movie and test the 3D Seat-to-Screen POV to reserve your seats.
          </p>
          <button
            type="button"
            onClick={onExploreMovies}
            className="mt-5 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-extrabold text-slate-950 transition hover:bg-amber-400"
          >
            Explore Now Showing
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg sm:flex-row sm:items-center"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    {booking.status}
                  </span>
                  <span className="font-mono text-xs text-slate-400">#{booking.id}</span>
                </div>

                <h3 className="text-lg font-extrabold text-white">{booking.movieTitle}</h3>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-amber-400" /> {booking.theaterName}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-amber-400" /> {booking.dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-amber-400" /> {booking.showtime}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-amber-300">
                    <Armchair className="h-3.5 w-3.5" /> Seats: {booking.seats.join(', ')}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 border-t border-slate-800 pt-3 sm:border-none sm:pt-0">
                <button
                  type="button"
                  onClick={() => onViewTicket(booking)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-400"
                >
                  <QrCode className="h-4 w-4" /> E-Ticket
                </button>
                <button
                  type="button"
                  onClick={() => onCancelBooking(booking.id)}
                  title="Cancel Booking"
                  className="inline-flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20"
                >
                  <Trash2 className="h-4 w-4" /> Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
