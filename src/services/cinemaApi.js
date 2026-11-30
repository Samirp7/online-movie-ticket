import {
  MOVIES,
  COMING_SOON,
  THEATERS,
  SHOWTIMES,
  getSeededOccupiedSeats,
} from '../data/mockCinemaData';

const LIVE_CACHE_KEY = 'emovieticket_official_hd_v6';

function getEnvTmdbKey() {
  return (import.meta.env.VITE_TMDB_API_KEY || import.meta.env.VITE_TMDB_TOKEN || '').trim();
}

async function tmdbFetch(endpoint, params = {}) {
  const token = getEnvTmdbKey();
  if (!token) return null;

  const isV4Bearer = token.length > 45;
  const url = new URL(`https://api.themoviedb.org/3${endpoint}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  if (!isV4Bearer) {
    url.searchParams.set('api_key', token);
  }

  const res = await fetch(url.toString(), {
    headers: isV4Bearer
      ? { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
      : { 'Content-Type': 'application/json' },
  });

  if (!res.ok) return null;
  return res.json();
}

function normalizeTitle(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/\(3d\)|\(imax\)/gi, '')
    .replace(/[^a-z0-9]/g, '');
}

function mapTmdbRecordToMovie(item, isUpcoming = false, index = 0) {
  const langMap = {
    ne: 'Nepali',
    hi: 'Hindi',
    en: 'English',
    ja: 'Japanese',
    ko: 'Korean',
  };
  const language = langMap[item.original_language] || 'International';
  const accents = ['#6366f1', '#0ea5e9', '#e11d48', '#d97706', '#10b981', '#8b5cf6'];

  return {
    id: `tmdb-${item.id}`,
    tmdbId: item.id,
    title: item.title || item.original_title,
    tagline: isUpcoming
      ? `Releasing ${item.release_date || 'Soon'} • Official Theatrical`
      : 'Now Showing in Nepal • Dolby Atmos & 3D',
    description:
      item.overview ||
      'Experience this official theatrical release in 4K Laser projection and Dolby Atmos surround sound.',
    genre: isUpcoming ? 'Upcoming Release' : `${language} Theatrical`,
    duration: '2h 25m',
    rating: item.adult ? 'A' : 'PG-13',
    score: item.vote_average ? Number(item.vote_average.toFixed(1)) : 8.6,
    language,
    releaseDate: item.release_date || (isUpcoming ? 'Coming Soon' : 'Now Showing'),
    isNewRelease: !isUpcoming && index < 4,
    accent: accents[index % accents.length],
    formats: index % 2 === 0 ? ['Dolby Atmos', '3D Laser'] : ['2D', 'Dolby Atmos'],
    poster: item.poster_path ? `https://image.tmdb.org/t/p/w780${item.poster_path}` : '',
    backdrop: item.backdrop_path
      ? `https://image.tmdb.org/t/p/original${item.backdrop_path}`
      : item.poster_path
      ? `https://image.tmdb.org/t/p/w1280${item.poster_path}`
      : '',
  };
}

async function enrichLocalMovieWithExactTmdb(movie) {
  if (movie.poster && movie.poster.startsWith('https://image.tmdb.org')) {
    return movie;
  }

  const query = movie.searchQuery || movie.title.replace(/\(3D\)/gi, '').trim();
  const data = await tmdbFetch('/search/movie', { query, include_adult: 'false' });
  const results = data?.results || [];
  if (!results.length) return movie;

  const targetNorm = normalizeTitle(query);
  const exactMatch =
    results.find((r) => r.poster_path && normalizeTitle(r.title) === targetNorm) ||
    results.find((r) => r.poster_path && normalizeTitle(r.original_title) === targetNorm);

  if (!exactMatch) return movie;

  return {
    ...movie,
    tmdbId: exactMatch.id,
    description: exactMatch.overview || movie.description,
    score: exactMatch.vote_average ? Number(exactMatch.vote_average.toFixed(1)) : movie.score,
    poster: `https://image.tmdb.org/t/p/w780${exactMatch.poster_path}`,
    backdrop: exactMatch.backdrop_path
      ? `https://image.tmdb.org/t/p/original${exactMatch.backdrop_path}`
      : `https://image.tmdb.org/t/p/w1280${exactMatch.poster_path}`,
  };
}

export async function fetchMovieTrailerKey(movie) {
  if (!movie?.tmdbId) return null;
  const data = await tmdbFetch(`/movie/${movie.tmdbId}/videos`);
  const videos = data?.results || [];
  const officialTrailer =
    videos.find((v) => v.site === 'YouTube' && v.type === 'Trailer' && v.official) ||
    videos.find((v) => v.site === 'YouTube' && v.type === 'Trailer') ||
    videos.find((v) => v.site === 'YouTube');
  return officialTrailer?.key || null;
}

export async function syncLiveNepalFeed(forceRefresh = false) {
  const hasKey = Boolean(getEnvTmdbKey());

  if (!forceRefresh) {
    try {
      const cached = JSON.parse(localStorage.getItem(LIVE_CACHE_KEY) || 'null');
      if (cached && cached.hasKey === hasKey && Date.now() - cached.syncedAt < 1000 * 60 * 60 * 6) {
        return cached;
      }
    } catch {
      // Ignore cache error
    }
  }

  let finalMovies = MOVIES;
  let finalComingSoon = COMING_SOON;

  if (hasKey) {
    const [enrichedNepal, nowPlayingRes, upcomingRes, hindiRes] = await Promise.all([
      Promise.all(MOVIES.map(enrichLocalMovieWithExactTmdb)),
      tmdbFetch('/movie/now_playing', { page: '1' }),
      tmdbFetch('/movie/upcoming', { page: '1' }),
      tmdbFetch('/discover/movie', {
        with_original_language: 'hi',
        sort_by: 'popularity.desc',
        page: '1',
      }),
    ]);

    const tmdbNow = (nowPlayingRes?.results || [])
      .filter((m) => m.poster_path && m.backdrop_path)
      .slice(0, 6)
      .map((m, i) => mapTmdbRecordToMovie(m, false, i));

    const tmdbHindi = (hindiRes?.results || [])
      .filter((m) => m.poster_path && m.backdrop_path)
      .slice(0, 3)
      .map((m, i) => mapTmdbRecordToMovie(m, false, i + 2));

    const tmdbUpcoming = (upcomingRes?.results || [])
      .filter((m) => m.poster_path)
      .slice(0, 8)
      .map((m, i) => mapTmdbRecordToMovie(m, true, i));

    const seen = new Set();
    const combinedNow = [...enrichedNepal, ...tmdbHindi, ...tmdbNow].filter((m) => {
      const key = normalizeTitle(m.title);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    if (combinedNow.length > 0) finalMovies = combinedNow;
    if (tmdbUpcoming.length > 0) finalComingSoon = tmdbUpcoming;
  }

  const payload = {
    syncedAt: Date.now(),
    hasKey,
    source: 'Live Nepal Multiplex Feed',
    movies: finalMovies,
    comingSoon: finalComingSoon,
    theaters: THEATERS,
    showtimes: SHOWTIMES,
  };

  try {
    localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota error
  }

  return payload;
}

export async function fetchNowShowingMovies() {
  const feed = await syncLiveNepalFeed(false);
  return feed.movies;
}

export async function fetchComingSoonMovies() {
  const feed = await syncLiveNepalFeed(false);
  return feed.comingSoon;
}

export async function fetchTheaters() {
  return THEATERS;
}

export async function fetchShowtimes(movieId) {
  if (!movieId) return SHOWTIMES;
  const matches = SHOWTIMES.filter((s) => String(s.movieId) === String(movieId));
  return matches.length > 0 ? matches : SHOWTIMES;
}

export async function fetchOccupiedSeats(showtimeId, theaterId, hall, time) {
  return getSeededOccupiedSeats(showtimeId, theaterId, hall, time);
}

export default {
  syncLiveNepalFeed,
  fetchMovieTrailerKey,
  fetchNowShowingMovies,
  fetchComingSoonMovies,
  fetchTheaters,
  fetchShowtimes,
  fetchOccupiedSeats,
};