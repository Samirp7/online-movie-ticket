import {
  MOVIES,
  COMING_SOON,
  THEATERS,
  SHOWTIMES,
  getSeededOccupiedSeats,
  buildPosterDataUri,
} from '../data/mockCinemaData';

const LIVE_CACHE_KEY = 'emovieticket_forever_live_v2';
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || '';

function mapTmdbMovie(item, isUpcoming = false) {
  const title = item.title || item.original_title || 'Untitled Release';
  const langMap = { ne: 'Nepali', hi: 'Hindi', en: 'English', ja: 'Japanese', ko: 'Korean' };
  const language = langMap[item.original_language] || 'International';

  return {
    id: `tmdb-${item.id}`,
    title,
    tagline: isUpcoming ? `Releasing ${item.release_date}` : 'Now Playing in Cinemas',
    description: item.overview || 'Experience this theatrical release in Dolby Atmos & 3D.',
    genre: isUpcoming ? 'Upcoming Theatrical' : 'Now Showing',
    duration: '2h 25m',
    rating: item.adult ? 'A' : 'PG-13',
    score: item.vote_average ? Number(item.vote_average.toFixed(1)) : 8.5,
    language,
    releaseDate: item.release_date || (isUpcoming ? 'Coming Soon' : 'Now Showing'),
    isNewRelease: !isUpcoming,
    formats: ['Dolby Atmos', '2D'],
    poster: item.poster_path
      ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
      : buildPosterDataUri(title, `${language} • ${item.release_date || ''}`),
    backdrop: item.backdrop_path
      ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}`
      : buildPosterDataUri(title, 'NOW SHOWING IN NEPAL'),
  };
}

async function fetchTmdbLiveCatalog() {
  if (!TMDB_API_KEY) return null;

  try {
    const [nowRes, upRes, nepalRes] = await Promise.all([
      fetch(`https://api.themoviedb.org/3/movie/now_playing?api_key=${TMDB_API_KEY}&page=1`),
      fetch(`https://api.themoviedb.org/3/movie/upcoming?api_key=${TMDB_API_KEY}&page=1`),
      fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_API_KEY}&with_original_language=ne&sort_by=primary_release_date.desc&page=1`
      ),
    ]);

    const [nowData, upData, nepalData] = await Promise.all([
      nowRes.json(),
      upRes.json(),
      nepalRes.json(),
    ]);

    const nepaliLive = (nepalData?.results || []).slice(0, 6).map((m) => mapTmdbMovie(m, false));
    const globalNow = (nowData?.results || []).slice(0, 6).map((m) => mapTmdbMovie(m, false));
    const globalSoon = (upData?.results || []).slice(0, 6).map((m) => mapTmdbMovie(m, true));

    const seen = new Set();
    const mergedNow = [...nepaliLive, ...globalNow].filter((m) => {
      if (seen.has(m.title.toLowerCase())) return false;
      seen.add(m.title.toLowerCase());
      return true;
    });

    return {
      movies: mergedNow,
      comingSoon: globalSoon,
    };
  } catch {
    return null;
  }
}

export async function syncLiveNepalFeed(forceRefresh = false) {
  if (!forceRefresh) {
    try {
      const cached = JSON.parse(localStorage.getItem(LIVE_CACHE_KEY) || 'null');
      if (cached && Date.now() - cached.syncedAt < 1000 * 60 * 60 * 6) {
        return cached;
      }
    } catch {
      // Ignore storage error
    }
  }

  let cronFeed = null;
  try {
    const jsonRes = await fetch('/live-nepal-shows.json', { cache: 'no-store' });
    if (jsonRes.ok) {
      cronFeed = await jsonRes.json();
    }
  } catch {
    // Optional cron JSON not present yet
  }

  const tmdbLive = await fetchTmdbLiveCatalog();

  const finalMovies =
    cronFeed?.movies?.length
      ? cronFeed.movies
      : tmdbLive?.movies?.length
      ? tmdbLive.movies
      : MOVIES;

  const finalComingSoon =
    cronFeed?.comingSoon?.length
      ? cronFeed.comingSoon
      : tmdbLive?.comingSoon?.length
      ? tmdbLive.comingSoon
      : COMING_SOON;

  const payload = {
    syncedAt: Date.now(),
    source: cronFeed
      ? 'Automated Nepal Multiplex Cron Feed'
      : tmdbLive
      ? 'Live TMDb + Nepal Cinema Catalog'
      : 'Nepal Multiplex Live Lineup',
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
  fetchNowShowingMovies,
  fetchComingSoonMovies,
  fetchTheaters,
  fetchShowtimes,
  fetchOccupiedSeats,
};