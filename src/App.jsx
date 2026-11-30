import React, { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import BookingPage from './pages/BookingPage';
import MyBookingsPage from './pages/MyBookingsPage';
import AuthModal from './components/AuthModal';
import MemberWalletModal from './components/MemberWalletModal';
import { getActiveMember, logoutMember } from './utils/memberStore';

const STORAGE_KEY = 'emovieticket_bookings_v1';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [bookingCount, setBookingCount] = useState(0);
  const [member, setMember] = useState(() => getActiveMember());
  const [authModalMode, setAuthModalMode] = useState(null); // 'register' | 'login' | null
  const [isWalletOpen, setIsWalletOpen] = useState(false);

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
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5">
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
                3D Seat Preview • Loyalty Club • QR Pass
              </span>
            </div>
          </button>

          <nav className="flex flex-wrap items-center gap-2 sm:gap-2.5">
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

            {member ? (
              <button
                type="button"
                onClick={() => setIsWalletOpen(true)}
                className="flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/15 px-3.5 py-2 text-xs font-extrabold text-amber-300 hover:bg-amber-500/25 transition cursor-pointer"
              >
                <span>★ {member.points} Pts</span>
                <span className="hidden sm:inline text-white/90">({member.fullName.split(' ')[0]})</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalMode('register')}
                className="rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-slate-950 shadow-lg shadow-amber-400/20 hover:bg-amber-300 transition cursor-pointer"
              >
                Register / Sign In
              </button>
            )}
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
            member={member}
            onOpenAuth={(mode) => setAuthModalMode(mode)}
          />
        )}

        {currentPage === 'booking' && (
          <BookingPage
            movie={selectedMovie}
            selectedMovie={selectedMovie}
            member={member}
            onMemberUpdated={(updatedMember) => setMember(updatedMember)}
            onOpenAuth={(mode) => setAuthModalMode(mode)}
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

      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        eMovieTicket Nepal • Infinity Movies, QFX, Big Movies, FCube & iNi Cinemas Loyalty & 3D Ticketing
      </footer>

      {/* Registration / Login Modal */}
      <AuthModal
        isOpen={Boolean(authModalMode)}
        initialTab={authModalMode || 'register'}
        onClose={() => setAuthModalMode(null)}
        onAuthSuccess={(loggedInMember) => setMember(loggedInMember)}
      />

      {/* Member Loyalty Card & Points History Modal */}
      <MemberWalletModal
        member={isWalletOpen ? member : null}
        onClose={() => setIsWalletOpen(false)}
        onLogout={() => {
          logoutMember();
          setMember(null);
        }}
      />
    </div>
  );
}