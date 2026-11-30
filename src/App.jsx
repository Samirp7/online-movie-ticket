import React, { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import BookingPage from './pages/BookingPage';
import MyBookingsPage from './pages/MyBookingsPage';

const STORAGE_KEY = 'emovieticket_bookings_v1';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [bookingCount, setBookingCount] = useState(0);

  const refreshBookingCount = () => {
    try {
      const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      setBookingCount(Array.isArray(list) ? list.length : 0);
    } catch {
      setBookingCount(0);
    }
  };

  useEffect(() => {
    refreshBookingCount();
  }, [currentPage]);

  const handleNavigate = (page, moviePayload = null) => {
    if (moviePayload) setSelectedMovie(moviePayload);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookMovie = (movie) => {
    setSelectedMovie(movie);
    setCurrentPage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      {/* Global Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-sky-500 text-sm font-black text-white shadow-lg shadow-indigo-600/30">
              eM
            </span>
            <div>
              <span className="block text-base font-extrabold tracking-tight text-white">
                eMovieTicket <span className="text-indigo-400">Nepal</span>
              </span>
              <span className="block text-[10px] font-medium text-slate-400">
                3D Seat Preview & Instant QR Pass
              </span>
            </div>
          </button>

          <nav className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                currentPage === 'home'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
            >
              Movies
            </button>

            <button
              type="button"
              onClick={() => handleNavigate('my-bookings')}
              className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                currentPage === 'my-bookings'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-700 bg-slate-900 text-slate-200 hover:border-indigo-500'
              }`}
            >
              <span>My QR Tickets</span>
              {bookingCount > 0 && (
                <span className="rounded-full bg-indigo-500 px-2 py-0.5 text-[10px] font-extrabold text-white">
                  {bookingCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Active View */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onSelectMovie={handleBookMovie}
            onBookMovie={handleBookMovie}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'booking' && (
          <BookingPage
            movie={selectedMovie}
            selectedMovie={selectedMovie}
            onBack={() => handleNavigate('home')}
            onNavigate={handleNavigate}
            onBookingConfirmed={refreshBookingCount}
          />
        )}

        {currentPage === 'my-bookings' && (
          <MyBookingsPage
            onNavigate={handleNavigate}
            onBrowseMovies={() => handleNavigate('home')}
            onBack={() => handleNavigate('home')}
            onBookingsChanged={refreshBookingCount}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        eMovieTicket Nepal • Supporting QFX, Big Movies, FCube, INI & One Cinemas Across Nepal
      </footer>
    </div>
  );
}