import React, { useState, useEffect, useMemo } from 'react';
import * as cinemaData from '../data/mockCinemaData';
import SeatMap from '../components/SeatMap';
import SeatPovViewport from '../components/SeatPovViewport';
import TicketModal from '../components/TicketModal';
import { calculateSeatPerspective, getSeatTier } from '../utils/seatPerspective';

const SHOWTIMES = ['1:30 PM', '4:45 PM', '7:30 PM (IMAX)', '10:15 PM'];
const STORAGE_KEY = 'emovieticket_bookings_v1';

export default function BookingPage({
  movie: propMovie,
  selectedMovie,
  onBack,
  onNavigate,
  onBookingConfirmed,
}) {
  const moviesList = cinemaData.MOVIES || cinemaData.movies || cinemaData.default || [];
  const movie =
    propMovie ||
    selectedMovie ||
    moviesList[0] || {
      id: '1',
      title: 'Interstellar: IMAX Re-Release',
      genre: 'Sci-Fi / Adventure',
      duration: '2h 49m',
    };

  const [selectedShowtime, setSelectedShowtime] = useState(SHOWTIMES[2]);
  const [selectedSeats, setSelectedSeats] = useState(['E6', 'E7']);
  const [hoveredSeat, setHoveredSeat] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(300); // 5-minute seat lock
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [savedBookings, setSavedBookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  });

  const occupiedSeats = useMemo(() => {
    const baseOccupied = ['B5', 'B6', 'C7', 'D4', 'D5', 'E1', 'E2', 'F8', 'F9', 'G6'];
    const userBooked = savedBookings
      .filter((b) => String(b.movieId) === String(movie.id) && b.showtime === selectedShowtime)
      .flatMap((b) => b.seats);
    return Array.from(new Set([...baseOccupied, ...userBooked]));
  }, [savedBookings, movie.id, selectedShowtime]);

  useEffect(() => {
    if (selectedSeats.length === 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSelectedSeats([]);
          return 300;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [selectedSeats.length]);

  const handleToggleSeat = (seatId) => {
    setSecondsLeft(300);
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((s) => s !== seatId) : [...prev, seatId]
    );
  };

  const handleBulkSelectSeats = (seats) => {
    setSecondsLeft(300);
    setSelectedSeats(seats);
  };

  const activePovSeat = hoveredSeat || selectedSeats[selectedSeats.length - 1] || 'E6';

  const totalPrice = selectedSeats.reduce(
    (sum, seat) => sum + getSeatTier(seat[0]).price,
    0
  );

  const avgImmersion = selectedSeats.length
    ? Math.round(
        selectedSeats.reduce(
          (sum, seat) => sum + calculateSeatPerspective(seat).immersionScore,
          0
        ) / selectedSeats.length
      )
    : 0;

  const handleConfirmBooking = () => {
    if (selectedSeats.length === 0) return;

    const newBooking = {
      bookingId: `EMT-${Date.now().toString(36).toUpperCase()}`,
      movieId: movie.id,
      movieTitle: movie.title,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      showtime: selectedShowtime,
      auditorium: selectedShowtime.includes('IMAX') ? 'IMAX Laser Hall 1' : 'Dolby Atmos Hall 2',
      seats: [...selectedSeats].sort(),
      totalPrice,
      avgImmersion,
      bookedAt: new Date().toISOString(),
    };

    const updated = [newBooking, ...savedBookings];
    setSavedBookings(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setConfirmedBooking(newBooking);
    setSelectedSeats([]);
    if (onBookingConfirmed) onBookingConfirmed(newBooking);
  };

  const handleGoToBookings = () => {
    setConfirmedBooking(null);
    if (typeof onNavigate === 'function') {
      onNavigate('my-bookings');
    } else if (typeof onBack === 'function') {
      onBack();
    }
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 text-white">
      {/* Movie & Showtime Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
        <div>
          {(onBack || onNavigate) && (
            <button
              type="button"
              onClick={() => (onBack ? onBack() : onNavigate('home'))}
              className="mb-2 inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-white transition"
            >
              ← Back to Movies
            </button>
          )}
          <div className="block text-xs font-bold tracking-wider text-indigo-400 uppercase">
            {movie.genre || 'Now Showing'} • {movie.duration || '2h 15m'}
          </div>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold">{movie.title}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {SHOWTIMES.map((time) => (
            <button
              key={time}
              type="button"
              onClick={() => {
                setSelectedShowtime(time);
                setSelectedSeats([]);
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                selectedShowtime === time
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'border border-slate-700 bg-slate-950 text-slate-300 hover:border-indigo-500'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-Column Layout: 3D POV + Seat Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-4">
          <SeatPovViewport
            activeSeat={activePovSeat}
            movieTitle={movie.title}
            isHoveredPreview={Boolean(hoveredSeat)}
          />

          {/* Smart Checkout Summary Card */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300">
                Booking Summary
              </h2>
              {selectedSeats.length > 0 && (
                <span className="rounded-full bg-amber-500/15 px-3 py-1 font-mono text-xs font-bold text-amber-300 border border-amber-500/30">
                  Seats held for {mins}:{secs}
                </span>
              )}
            </div>

            {selectedSeats.length === 0 ? (
              <p className="mt-3 text-sm text-slate-400">
                Select seats on the map or click{' '}
                <strong className="text-indigo-300">Auto-Pick Best Seats</strong> to lock your spots.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {selectedSeats.map((seat) => {
                    const tier = getSeatTier(seat[0]);
                    return (
                      <span
                        key={seat}
                        className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-300"
                      >
                        {seat} ({tier.badge} • ${tier.price})
                      </span>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between border-t border-slate-800 pt-3">
                  <div>
                    <span className="block text-xs text-slate-400">
                      Total ({selectedSeats.length} {selectedSeats.length === 1 ? 'ticket' : 'tickets'})
                    </span>
                    <span className="text-2xl font-extrabold text-white">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleConfirmBooking}
                    className="rounded-xl bg-emerald-500 px-6 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 transition cursor-pointer"
                  >
                    Generate QR Ticket →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-6">
          <SeatMap
            selectedSeats={selectedSeats}
            occupiedSeats={occupiedSeats}
            onToggleSeat={handleToggleSeat}
            onBulkSelectSeats={handleBulkSelectSeats}
            onHoverSeat={setHoveredSeat}
          />
        </div>
      </div>

      {/* Confirmed QR Ticket Modal */}
      <TicketModal
        booking={confirmedBooking}
        onClose={() => setConfirmedBooking(null)}
        onGoToBookings={handleGoToBookings}
      />
    </div>
  );
}