import {
  MOVIES,
  COMING_SOON,
  THEATERS,
  SHOWTIMES,
  getSeededOccupiedSeats,
} from '../data/mockCinemaData';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.trim() || '';
const BOOKINGS_STORAGE_KEY = 'cineview_bookings_v1';
const LOCKED_SEATS_STORAGE_KEY = 'cineview_locked_seats_v1';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `API request failed: ${response.status}`);
  }
  return response.json();
}

function getLocalLockedMap() {
  try {
    return JSON.parse(localStorage.getItem(LOCKED_SEATS_STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveLocalLockedMap(map) {
  localStorage.setItem(LOCKED_SEATS_STORAGE_KEY, JSON.stringify(map));
}

export const cinemaApi = {
  isRemoteBackendEnabled() {
    return Boolean(API_BASE_URL);
  },

  async getMovies() {
    if (API_BASE_URL) return request('/movies');
    return { nowShowing: MOVIES, comingSoon: COMING_SOON };
  },

  async getTheaters() {
    if (API_BASE_URL) return request('/theaters');
    return THEATERS;
  },

  async getShowtimes({ movieId, theaterId, date }) {
    if (API_BASE_URL) {
      const params = new URLSearchParams({ movieId, theaterId, date });
      return request(`/showtimes?${params.toString()}`);
    }
    return SHOWTIMES;
  },

  async getOccupiedSeats({ movieId, theaterId, date, showtimeId }) {
    if (API_BASE_URL) {
      const params = new URLSearchParams({ movieId, theaterId, date, showtimeId });
      return request(`/showtimes/${showtimeId}/seats?${params.toString()}`);
    }
    const key = `${movieId}_${theaterId}_${date}_${showtimeId}`;
    const localLocked = getLocalLockedMap()[key] || [];
    const seeded = getSeededOccupiedSeats(showtimeId);
    return Array.from(new Set([...seeded, ...localLocked]));
  },

  async createBooking(bookingPayload) {
    if (API_BASE_URL) {
      return request('/bookings', {
        method: 'POST',
        body: JSON.stringify(bookingPayload),
      });
    }

    const newBooking = {
      ...bookingPayload,
      id: `CV-${Math.floor(100000 + Math.random() * 900000)}`,
      bookedAt: new Date().toISOString(),
      status: 'CONFIRMED',
    };

    const existing = await this.getBookings();
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify([newBooking, ...existing]));

    const key = `${bookingPayload.movieId}_${bookingPayload.theaterId}_${bookingPayload.date}_${bookingPayload.showtimeId}`;
    const lockedMap = getLocalLockedMap();
    lockedMap[key] = Array.from(new Set([...(lockedMap[key] || []), ...bookingPayload.seats]));
    saveLocalLockedMap(lockedMap);

    return newBooking;
  },

  async getBookings() {
    if (API_BASE_URL) return request('/bookings');
    try {
      return JSON.parse(localStorage.getItem(BOOKINGS_STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  },

  async cancelBooking(bookingId) {
    if (API_BASE_URL) {
      return request(`/bookings/${bookingId}`, { method: 'DELETE' });
    }
    const existing = await this.getBookings();
    const target = existing.find((b) => b.id === bookingId);
    const updated = existing.filter((b) => b.id !== bookingId);
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updated));

    if (target) {
      const key = `${target.movieId}_${target.theaterId}_${target.date}_${target.showtimeId}`;
      const lockedMap = getLocalLockedMap();
      if (lockedMap[key]) {
        lockedMap[key] = lockedMap[key].filter((s) => !target.seats.includes(s));
        saveLocalLockedMap(lockedMap);
      }
    }
    return { success: true };
  },
};
