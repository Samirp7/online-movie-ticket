import React, { useState, useEffect, useMemo } from 'react';
import * as cinemaData from '../data/mockCinemaData';
import SeatMap from '../components/SeatMap';
import SeatPovViewport from '../components/SeatPovViewport';
import TicketModal from '../components/TicketModal';
import PaymentModal from '../components/PaymentModal';
import { calculateSeatPerspective, getSeatTier } from '../utils/seatPerspective';
import { applyBookingPoints } from '../utils/memberStore';

const SHOWTIMES = ['11:30 AM (Morning)', '2:45 PM', '6:15 PM', '9:15 PM (Night)'];
const STORAGE_KEY = 'emovieticket_bookings_v1';

export default function BookingPage({
  movie: propMovie,
  selectedMovie,
  member,
  onMemberUpdated,
  onOpenAuth,
  onBack,
  onNavigate,
  onBookingConfirmed,
}) {
  const moviesList = cinemaData.MOVIES || cinemaData.movies || cinemaData.default || [];
  const cinemas = cinemaData.NEPAL_CINEMAS || [];
  const cities = cinemaData.NEPAL_CITIES || ['All Cities', 'Kathmandu', 'Lalitpur'];

  const movie =
    propMovie ||
    selectedMovie ||
    moviesList[0] || {
      id: 'np-1',
      title: 'Godzilla Minus Zero',
      genre: 'Action / Sci-Fi',
      duration: '2h 20m',
    };

  const [selectedCity, setSelectedCity] = useState('All Cities');
  const filteredCinemas = useMemo(() => {
    if (selectedCity === 'All Cities') return cinemas;
    return cinemas.filter((c) => c.city === selectedCity);
  }, [cinemas, selectedCity]);

  const [selectedCinemaId, setSelectedCinemaId] = useState(cinemas[0]?.id || 'infinity-movies');
  const activeCinema = useMemo(
    () =>
      filteredCinemas.find((c) => c.id === selectedCinemaId) ||
      filteredCinemas[0] ||
      cinemas[0],
    [filteredCinemas, selectedCinemaId, cinemas]
  );

  const [selectedHall, setSelectedHall] = useState(activeCinema?.halls?.[0] || 'Audi 1');
  const [selectedShowtime, setSelectedShowtime] = useState(SHOWTIMES[2]);
  const [selectedSeats, setSelectedSeats] = useState(['E6', 'E7']);
  const [hoveredSeat, setHoveredSeat] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(300);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [savedBookings, setSavedBookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (activeCinema?.halls?.length && !activeCinema.halls.includes(selectedHall)) {
      setSelectedHall(activeCinema.halls[0]);
      setSelectedSeats([]);
    }
  }, [activeCinema, selectedHall]);

  const occupiedSeats = useMemo(() => {
    const baseOccupied = cinemaData.getSeededOccupiedSeats(
      movie.id,
      activeCinema?.id,
      selectedHall,
      selectedShowtime
    );
    const userBooked = savedBookings
      .filter(
        (b) =>
          String(b.movieId) === String(movie.id) &&
          b.cinemaId === activeCinema?.id &&
          b.auditorium === selectedHall &&
          b.showtime === selectedShowtime
      )
      .flatMap((b) => b.seats);
    return Array.from(new Set([...baseOccupied, ...userBooked]));
  }, [savedBookings, movie.id, activeCinema, selectedHall, selectedShowtime]);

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

  const subtotalPrice = selectedSeats.reduce(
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

  const handlePaymentSuccess = ({
    paymentMethod,
    customerName,
    customerPhone,
    pointsRedeemed,
    finalPayable,
  }) => {
    let earnedPoints = 0;
    if (member?.memberId) {
      const rewardRes = applyBookingPoints({
        memberId: member.memberId,
        amountPaid: finalPayable,
        pointsRedeemed,
        movieTitle: movie.title,
      });
      earnedPoints = rewardRes.earnedPoints;
      if (rewardRes.member && onMemberUpdated) {
        onMemberUpdated(rewardRes.member);
      }
    }

    const newBooking = {
      bookingId: `EMT-NP-${Date.now().toString(36).toUpperCase()}`,
      movieId: movie.id,
      movieTitle: movie.title,
      cinemaId: activeCinema.id,
      cinemaName: activeCinema.name,
      cinemaLocation: activeCinema.location,
      cinemaCity: activeCinema.city,
      auditorium: selectedHall,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      showtime: selectedShowtime,
      seats: [...selectedSeats].sort(),
      totalPrice: finalPayable,
      paymentMethod,
      customerName,
      customerPhone,
      earnedPoints,
      avgImmersion,
      bookedAt: new Date().toISOString(),
    };

    const updated = [newBooking, ...savedBookings];
    setSavedBookings(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setIsPaymentOpen(false);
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
      {/* Movie Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
        <div>
          {(onBack || onNavigate) && (
            <button
              type="button"
              onClick={() => (onBack ? onBack() : onNavigate('home'))}
              className="mb-2 inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-white transition cursor-pointer"
            >
              ← Back to Movies
            </button>
          )}
          <div className="block text-xs font-bold tracking-wider text-indigo-400 uppercase">
            {movie.genre || 'Now Showing'} • {movie.duration || '2h 30m'}
          </div>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold">{movie.title}</h1>
        </div>

        <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/30 px-4 py-2.5 text-right">
          <span className="block text-[11px] font-semibold text-indigo-300 uppercase">
            Selected Venue
          </span>
          <span className="text-sm font-extrabold text-white">{activeCinema?.name}</span>
          <span className="block text-xs text-slate-400">📍 {activeCinema?.location}</span>
        </div>
      </div>

      {/* Nepal City, Cinema Hall & Showtime Selector */}
      <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/75 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
            1. Choose City & Nepal Multiplex
          </span>
          <div className="flex flex-wrap gap-1.5">
            {cities.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => {
                  setSelectedCity(city);
                  setSelectedSeats([]);
                }}
                className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                  selectedCity === city
                    ? 'bg-emerald-500 text-slate-950'
                    : 'border border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Cinema Hall Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredCinemas.map((cinema) => {
            const isSelected = activeCinema?.id === cinema.id;
            return (
              <button
                key={cinema.id}
                type="button"
                onClick={() => {
                  setSelectedCinemaId(cinema.id);
                  setSelectedHall(cinema.halls[0]);
                  setSelectedSeats([]);
                }}
                className={`rounded-xl border p-3.5 text-left transition cursor-pointer ${
                  isSelected
                    ? 'border-indigo-400 bg-indigo-950/45 shadow-lg shadow-indigo-950/50'
                    : 'border-slate-800 bg-slate-950/70 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-extrabold text-white">{cinema.name}</span>
                  <span className="shrink-0 rounded bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-indigo-300">
                    {cinema.city}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">📍 {cinema.location}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {cinema.facilities.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-slate-900 px-1.5 py-0.5 text-[10px] text-slate-300 border border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Screen & Showtime Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase mr-1">Screen:</span>
            {activeCinema?.halls.map((hall) => (
              <button
                key={hall}
                type="button"
                onClick={() => {
                  setSelectedHall(hall);
                  setSelectedSeats([]);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  selectedHall === hall
                    ? 'bg-sky-500 text-slate-950'
                    : 'border border-slate-700 bg-slate-950 text-slate-300 hover:border-sky-500'
                }`}
              >
                {hall}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase mr-1">Showtime:</span>
            {SHOWTIMES.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => {
                  setSelectedShowtime(time);
                  setSelectedSeats([]);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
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
      </div>

      {/* Main 2-Column Layout: 3D POV + Seat Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-4">
          <SeatPovViewport
            activeSeat={activePovSeat}
            movie={movie}
            movieTitle={movie.title}
            cinemaName={activeCinema?.name}
            hallName={selectedHall}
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
                        {seat} ({tier.badge} • Rs. {tier.price})
                      </span>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between border-t border-slate-800 pt-3">
                  <div>
                    <span className="block text-xs text-slate-400">
                      Subtotal ({selectedSeats.length} {selectedSeats.length === 1 ? 'ticket' : 'tickets'})
                    </span>
                    <span className="text-2xl font-extrabold text-white">
                      Rs. {subtotalPrice.toLocaleString()}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsPaymentOpen(true)}
                    className="rounded-xl bg-emerald-500 px-6 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 transition cursor-pointer"
                  >
                    Proceed to Pay →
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

      {/* Nepal Payment & Points Redemption Modal */}
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        bookingDraft={{
          movieTitle: movie.title,
          seats: [...selectedSeats].sort(),
          subtotal: subtotalPrice,
        }}
        member={member}
        onOpenAuth={() => {
          setIsPaymentOpen(false);
          if (onOpenAuth) onOpenAuth('register');
        }}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* Confirmed QR Ticket Modal */}
      <TicketModal
        booking={confirmedBooking}
        onClose={() => setConfirmedBooking(null)}
        onGoToBookings={handleGoToBookings}
      />
    </div>
  );
}