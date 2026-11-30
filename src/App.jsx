import React, { useEffect, useState } from 'react';
import { cinemaApi } from './services/cinemaApi';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import BookingPage from './pages/BookingPage';
import MyBookingsPage from './pages/MyBookingsPage';
import TicketModal from './components/TicketModal';

export default function App() {
  const [theaters, setTheaters] = useState([]);
  const [selectedTheaterId, setSelectedTheaterId] = useState('');
  const [nowShowing, setNowShowing] = useState([]);
  const [comingSoon, setComingSoon] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Navigation state: 'home' | 'booking' | 'bookings'
  const [activeView, setActiveView] = useState('home');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [activeTicketModal, setActiveTicketModal] = useState(null);

  useEffect(() => {
    async function initApp() {
      const [theaterList, movieCatalog, savedBookings] = await Promise.all([
        cinemaApi.getTheaters(),
        cinemaApi.getMovies(),
        cinemaApi.getBookings(),
      ]);
      setTheaters(theaterList);
      if (theaterList.length > 0) {
        setSelectedTheaterId(theaterList[0].id);
      }
      setNowShowing(movieCatalog.nowShowing || []);
      setComingSoon(movieCatalog.comingSoon || []);
      setBookings(savedBookings);
    }
    initApp();
  }, []);

  const selectedTheater =
    theaters.find((t) => t.id === selectedTheaterId) || theaters[0] || {
      id: 'downtown-imax',
      name: 'CineView Downtown IMAX',
    };

  const handleSelectMovieForBooking = (movie) => {
    setSelectedMovie(movie);
    setActiveView('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookingConfirmed = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
    setActiveTicketModal(newBooking);
    setActiveView('bookings');
  };

  const handleCancelBooking = async (bookingId) => {
    await cinemaApi.cancelBooking(bookingId);
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar
        theaters={theaters}
        selectedTheaterId={selectedTheater.id}
        onSelectTheater={setSelectedTheaterId}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        bookingsCount={bookings.length}
        isBackendConnected={cinemaApi.isRemoteBackendEnabled()}
      />

      {activeView === 'home' && (
        <HomePage
          nowShowing={nowShowing}
          comingSoon={comingSoon}
          searchQuery={searchQuery}
          onSelectMovie={handleSelectMovieForBooking}
        />
      )}

      {activeView === 'booking' && selectedMovie && (
        <BookingPage
          movie={selectedMovie}
          theater={selectedTheater}
          onBack={() => setActiveView('home')}
          onBookingConfirmed={handleBookingConfirmed}
        />
      )}

      {activeView === 'bookings' && (
        <MyBookingsPage
          bookings={bookings}
          onViewTicket={(booking) => setActiveTicketModal(booking)}
          onCancelBooking={handleCancelBooking}
          onExploreMovies={() => setActiveView('home')}
        />
      )}

      <TicketModal
        booking={activeTicketModal}
        onClose={() => setActiveTicketModal(null)}
      />

      <footer className="mt-16 border-t border-slate-900 py-8 text-center text-xs text-slate-500">
        CineView Online Movie Booking System • Modular React + Vite Architecture Ready for Vercel & REST API Integration
      </footer>
    </div>
  );
}
