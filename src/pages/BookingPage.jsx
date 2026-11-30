import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Clock,
  CreditCard,
  Loader2,
  ShieldCheck,
  Ticket,
} from 'lucide-react';
import { cinemaApi } from '../services/cinemaApi';
import { getTierForRow } from '../data/mockCinemaData';
import SeatMap from '../components/SeatMap';
import SeatPovViewport from '../components/SeatPovViewport';

function buildNextFiveDays() {
  const days = [];
  const base = new Date();
  for (let i = 0; i < 5; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    days.push({
      iso: d.toISOString().split('T')[0],
      dayName: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' }),
      dateShort: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    });
  }
  return days;
}

export default function BookingPage({
  movie,
  theater,
  onBack,
  onBookingConfirmed,
}) {
  const dates = useMemo(() => buildNextFiveDays(), []);
  const [selectedDate, setSelectedDate] = useState(dates[0].iso);
  const [showtimes, setShowtimes] = useState([]);
  const [selectedShowtimeId, setSelectedShowtimeId] = useState('');
  const [occupiedSeats, setOccupiedSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [activePovSeat, setActivePovSeat] = useState('E6');
  const [customerEmail, setCustomerEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingSeats, setLoadingSeats] = useState(false);

  // Load showtimes for selected movie, theater & date
  useEffect(() => {
    let active = true;
    cinemaApi
      .getShowtimes({ movieId: movie.id, theaterId: theater.id, date: selectedDate })
      .then((list) => {
        if (!active) return;
        setShowtimes(list);
        if (list.length > 0 && !list.some((s) => s.id === selectedShowtimeId)) {
          setSelectedShowtimeId(list[2]?.id || list[0].id);
        }
      });
    return () => {
      active = false;
    };
  }, [movie.id, theater.id, selectedDate, selectedShowtimeId]);

  // Load occupied seats whenever showtime or date changes
  useEffect(() => {
    if (!selectedShowtimeId) return;
    let active = true;
    setLoadingSeats(true);
    cinemaApi
      .getOccupiedSeats({
        movieId: movie.id,
        theaterId: theater.id,
        date: selectedDate,
        showtimeId: selectedShowtimeId,
      })
      .then((occupied) => {
        if (!active) return;
        setOccupiedSeats(occupied);
        setSelectedSeats((prev) => prev.filter((s) => !occupied.includes(s)));
        setLoadingSeats(false);
      });
    return () => {
      active = false;
    };
  }, [movie.id, theater.id, selectedDate, selectedShowtimeId]);

  const handleToggleSeat = (seatId) => {
    setActivePovSeat(seatId);
    setSelectedSeats((prev) => {
      if (prev.includes(seatId)) {
        const remaining = prev.filter((s) => s !== seatId);
        if (remaining.length > 0) {
          setActivePovSeat(remaining[remaining.length - 1]);
        }
        return remaining;
      }
      if (prev.length >= 8) return prev; // Max 8 tickets per booking
      return [...prev, seatId].sort();
    });
  };

  const activeShowtime = showtimes.find((s) => s.id === selectedShowtimeId) || showtimes[0];
  const activeDateObj = dates.find((d) => d.iso === selectedDate) || dates[0];

  const subtotal = selectedSeats.reduce(
    (sum, seatId) => sum + getTierForRow(seatId[0]).price,
    0
  );
  const convenienceFee = selectedSeats.length > 0 ? +(selectedSeats.length * 1.5).toFixed(2) : 0;
  const totalAmount = +(subtotal + convenienceFee).toFixed(2);

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (selectedSeats.length === 0 || !activeShowtime) return;

    setIsSubmitting(true);
    try {
      const booking = await cinemaApi.createBooking({
        movieId: movie.id,
        movieTitle: movie.title,
        theaterId: theater.id,
        theaterName: theater.name,
        date: selectedDate,
        dateLabel: `${activeDateObj.dayName}, ${activeDateObj.dateShort}`,
        showtimeId: activeShowtime.id,
        showtime: activeShowtime.time,
        hall: activeShowtime.hall,
        seats: selectedSeats,
        customerEmail: customerEmail || 'guest@cineview.app',
        totalAmount,
      });
      onBookingConfirmed(booking);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      {/* Top Movie Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/75 p-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-amber-400/50 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <div>
            <h1 className="text-lg font-extrabold text-white sm:text-xl">{movie.title}</h1>
            <p className="text-xs text-slate-400">
              {theater.name} • {movie.genre} • {movie.duration}
            </p>
          </div>
        </div>
      </div>

      {/* Step 1: Date & Showtime Selector */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5">
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Date Picker */}
          <div className="lg:col-span-5">
            <label className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
              <Calendar className="h-3.5 w-3.5 text-amber-400" /> 1. Choose Date
            </label>
            <div className="grid grid-cols-5 gap-2">
              {dates.map((d) => (
                <button
                  key={d.iso}
                  type="button"
                  onClick={() => setSelectedDate(d.iso)}
                  className={`rounded-xl border px-2 py-2 text-center transition ${
                    selectedDate === d.iso
                      ? 'border-amber-400 bg-amber-500/15 text-amber-300'
                      : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="text-[11px] font-bold">{d.dayName}</div>
                  <div className="mt-0.5 text-[10px] opacity-80">{d.dateShort}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Showtime Picker */}
          <div className="lg:col-span-7">
            <label className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
              <Clock className="h-3.5 w-3.5 text-amber-400" /> 2. Choose Hall & Showtime
            </label>
            <div className="flex flex-wrap gap-2">
              {showtimes.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSelectedShowtimeId(st.id)}
                  className={`rounded-xl border px-3.5 py-2 text-left transition ${
                    selectedShowtimeId === st.id
                      ? 'border-amber-400 bg-amber-500/15 text-white shadow-sm shadow-amber-500/10'
                      : 'border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="text-xs font-extrabold">{st.time}</div>
                  <div className="text-[10px] text-slate-400">{st.hall}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Step 2 & 3: Interactive Seat Map + Live 3D Seat-to-Screen POV + Checkout */}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Left 7 Cols: Auditorium Seat Grid */}
        <div className="lg:col-span-7">
          {loadingSeats ? (
            <div className="flex h-80 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/60">
              <Loader2 className="h-6 w-6 animate-spin text-amber-400" />
            </div>
          ) : (
            <SeatMap
              occupiedSeats={occupiedSeats}
              selectedSeats={selectedSeats}
              activePovSeat={activePovSeat}
              onToggleSeat={handleToggleSeat}
              onHoverSeat={(seatId) => {
                if (selectedSeats.length === 0) {
                  setActivePovSeat(seatId);
                }
              }}
            />
          )}
        </div>

        {/* Right 5 Cols: First-Person 3D Seat-to-Screen POV + Summary */}
        <div className="space-y-5 lg:col-span-5">
          <SeatPovViewport
            movie={movie}
            activeSeatId={activePovSeat}
            selectedSeats={selectedSeats}
            occupiedSeats={occupiedSeats}
            onStepSeat={(nextSeat) => setActivePovSeat(nextSeat)}
            onSelectPovSeat={(seatId) => setActivePovSeat(seatId)}
          />

          {/* Checkout Card */}
          <form
            onSubmit={handleConfirmBooking}
            className="rounded-2xl border border-slate-800 bg-slate-900/85 p-5 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                <Ticket className="h-4 w-4 text-amber-400" /> Booking Summary
              </h3>
              <span className="text-xs text-slate-400">
                {selectedSeats.length} / 8 seats selected
              </span>
            </div>

            {selectedSeats.length === 0 ? (
              <p className="py-5 text-center text-xs text-slate-400">
                Click any available seat on the map to select it and unlock checkout.
              </p>
            ) : (
              <div className="mt-3 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {selectedSeats.map((s) => {
                    const tier = getTierForRow(s[0]);
                    return (
                      <span
                        key={s}
                        className="inline-flex items-center gap-1 rounded-lg border border-amber-400/30 bg-amber-500/10 px-2.5 py-1 text-xs font-bold text-amber-300"
                      >
                        {s} <span className="text-[10px] opacity-75">(${tier.price})</span>
                      </span>
                    );
                  })}
                </div>

                <div className="space-y-1.5 border-t border-slate-800 pt-3 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Tickets Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Online Booking Fee</span>
                    <span>${convenienceFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-800 pt-2 text-sm font-extrabold text-white">
                    <span>Total Payable</span>
                    <span className="text-amber-400">${totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-400">
                    Email for E-Ticket (optional)
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:from-amber-400 hover:to-orange-400 disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <CreditCard className="h-4 w-4" />
                  )}
                  {isSubmitting ? 'Confirming Seats...' : `Confirm & Pay $${totalAmount.toFixed(2)}`}
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  Instant digital QR ticket • Free cancellation up to 1h before showtime
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </main>
  );
}
