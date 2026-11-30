import {
  MOVIES,
  COMING_SOON,
  THEATERS,
  SHOWTIMES,
  getSeededOccupiedSeats,
} from '../data/mockCinemaData';

const LIVE_CACHE_KEY = 'emovieticket_real_posters_v4';
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || '';

async function fetchFromTmdb(query) {
  if (!TMDB_API_KEY) return null;
  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`
    );
    const data = await res.json();
    const hit = data?.results?.find((r) => r.poster_path) || data?.results?.[0];
    if (hit?.poster_path) {
      return {
        poster: `https://image.tmdb.org/t/p/w500${hit.poster_path}`,
        backdrop: hit.backdrop_path
          ? `https://image.tmdb.org/t/p/w1280${hit.backdrop_path}`
          : `https://image.tmdb.org/t/p/w500${hit.poster_path}`,
      };
    }
  } catch {
    // Continue to next source
  }
  return null;
}

async function fetchFromItunes(query) {
  try {
    const res = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=movie&limit=1`
    );
    const data = await res.json();
    const hit = data?.results?.[0];
    if (hit?.artworkUrl100) {
      const highRes = hit.artworkUrl100.replace('100x100bb', '600x900bb');
      return { poster: highRes, backdrop: highRes };
    }
  } catch {
    // Continue to Wikipedia
  }
  return null;
}

async function fetchFromWikipedia(query) {
  try {
    const searchRes = await fetch(
      `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
        query
      )}&format=json&origin=*`
    );
    const searchData = await searchRes.json();
    const pageTitle = searchData?.query?.search?.[0]?.title;
    if (!pageTitle) return null;

    const summaryRes = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(pageTitle)}`
    );
    const summary = await summaryRes.json();
    const img = summary?.originalimage?.source || summary?.thumbnail?.source;
    if (img) {
      return { poster: img, backdrop: img };
    }
  } catch {
    // Return null so MoviePoster renders theatrical billing poster
  }
  return null;
}

export async function resolveRealMoviePoster(movie) {
  if (movie.poster && movie.poster.startsWith('http')) {
    return movie;
  }

  const cleanTitle = movie.title.replace(/\(3D\)/gi, '').trim();
  const queries = [movie.searchQuery, cleanTitle].filter(Boolean);

  for (const q of queries) {
    const tmdb = await fetchFromTmdb(q);
    if (tmdb) return { ...movie, ...tmdb };

    const itunes = await fetchFromItunes(q);
    if (itunes) return { ...movie, ...itunes };

    const wiki = await fetchFromWikipedia(q);
    if (wiki) return { ...movie, ...wiki };
  }

  return movie;
}

export async function syncLiveNepalFeed(forceRefresh = false) {
  if (!forceRefresh) {
    try {
      const cached = JSON.parse(localStorage.getItem(LIVE_CACHE_KEY) || 'null');
      if (cached && Date.now() - cached.syncedAt < 1000 * 60 * 60 * 6) {
        return cached;
      }
    } catch {
      // Ignore cache error
    }
  }

  const [resolvedMovies, resolvedComingSoon] = await Promise.all([
    Promise.all(MOVIES.map(resolveRealMoviePoster)),
    Promise.all(COMING_SOON.map(resolveRealMoviePoster)),
  ]);

  const payload = {
    syncedAt: Date.now(),
    source: 'Nepal Multiplex Live Feed (Infinity • QFX • Big Movies • FCube • INI)',
    movies: resolvedMovies,
    comingSoon: resolvedComingSoon,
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
  resolveRealMoviePoster,
  fetchNowShowingMovies,
  fetchComingSoonMovies,
  fetchTheaters,
  fetchShowtimes,
  fetchOccupiedSeats,
};