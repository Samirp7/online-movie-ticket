export function buildPosterDataUri(title, subtitle, c1 = '#4f46e5', c2 = '#0f172a', theme = 'drama') {
  const safeTitle = String(title || 'eMovieTicket').replace(/[<>&'"]/g, '');
  const safeSub = String(subtitle || 'NOW SHOWING IN NEPAL').replace(/[<>&'"]/g, '');

  const artworkLayer =
    theme === 'scifi'
      ? `<circle cx="300" cy="340" r="145" fill="${c1}" fill-opacity="0.35"/>
         <circle cx="300" cy="340" r="95" fill="#38bdf8" fill-opacity="0.45"/>
         <ellipse cx="300" cy="345" rx="220" ry="38" fill="none" stroke="#e0f2fe" stroke-width="4" stroke-opacity="0.55" transform="rotate(-14 300 345)"/>`
      : theme === 'action'
      ? `<polygon points="300,150 450,460 150,460" fill="${c1}" fill-opacity="0.32"/>
         <polygon points="300,200 410,460 190,460" fill="#fbbf24" fill-opacity="0.28"/>
         <circle cx="300" cy="330" r="85" fill="#f97316" fill-opacity="0.45"/>`
      : `<polygon points="60,480 210,250 360,480" fill="#ffffff" fill-opacity="0.12"/>
         <polygon points="220,480 390,210 550,480" fill="#ffffff" fill-opacity="0.16"/>
         <circle cx="430" cy="210" r="46" fill="#fde68a" fill-opacity="0.75"/>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900" viewBox="0 0 600 900">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="52%" stop-color="${c2}"/>
        <stop offset="100%" stop-color="#020617"/>
      </linearGradient>
      <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#020617" stop-opacity="0.1"/>
        <stop offset="100%" stop-color="#020617" stop-opacity="0.92"/>
      </linearGradient>
    </defs>
    <rect width="600" height="900" fill="url(#bg)"/>
    <polygon points="120,0 260,0 440,560 40,560" fill="#ffffff" fill-opacity="0.06"/>
    <polygon points="340,0 480,0 560,560 160,560" fill="#ffffff" fill-opacity="0.05"/>
    ${artworkLayer}
    <rect x="24" y="24" width="552" height="852" rx="24" fill="none" stroke="#ffffff" stroke-opacity="0.18" stroke-width="2"/>
    <rect width="600" height="900" fill="url(#fade)"/>
    <rect x="48" y="48" width="196" height="36" rx="18" fill="#000000" fill-opacity="0.55"/>
    <text x="146" y="71" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="13" font-weight="800" text-anchor="middle" letter-spacing="2">NEPAL MULTIPLEX</text>
    <text x="300" y="655" fill="#ffffff" font-family="system-ui,sans-serif" font-size="36" font-weight="900" text-anchor="middle">${safeTitle.slice(0, 24)}</text>
    <text x="300" y="702" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="15" font-weight="700" text-anchor="middle" letter-spacing="2.5">${safeSub.slice(0, 34)}</text>
    <rect x="190" y="738" width="220" height="4" rx="2" fill="#818cf8"/>
    <text x="300" y="782" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="13" font-weight="600" text-anchor="middle" letter-spacing="3">DOLBY ATMOS • 3D LASER</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const NEPAL_CITIES = [
  'All Cities',
  'Kathmandu',
  'Lalitpur',
  'Bhaktapur',
  'Pokhara',
  'Chitwan',
];

export const NEPAL_CINEMAS = [
  {
    id: 'qfx-labim',
    name: 'QFX Cinemas — Labim Mall',
    city: 'Lalitpur',
    location: 'Pulchowk, Lalitpur',
    address: 'Labim Mall, Pulchowk, Lalitpur',
    halls: ['Audi 1 (Dolby Atmos)', 'Audi 2 (3D Laser)', 'Audi 3'],
    screens: 3,
    facilities: ['Dolby Atmos', '3D Laser', 'Underground Parking'],
  },
  {
    id: 'big-movies-citycentre',
    name: 'Big Movies — City Centre',
    city: 'Kathmandu',
    location: 'Kamalpokhari, Kathmandu',
    address: 'City Centre Mall, Kamalpokhari, Kathmandu',
    halls: ['Audi 1 (4K Laser)', 'Audi 2 (VIP Sofa)', 'Audi 3'],
    screens: 3,
    facilities: ['4K Projection', 'VIP Recliners', 'Food Court'],
  },
  {
    id: 'qfx-civil',
    name: 'QFX Cinemas — Civil Mall',
    city: 'Kathmandu',
    location: 'Sundhara, Kathmandu',
    address: 'Civil Mall, Sundhara, Kathmandu',
    halls: ['Audi 1 (Premium)', 'Audi 2 (Platinum)', 'Audi 3 (Platinum)'],
    screens: 3,
    facilities: ['Dolby 7.1', 'Central Location'],
  },
  {
    id: 'qfx-chhaya',
    name: 'QFX Cinemas — Chhaya Center',
    city: 'Kathmandu',
    location: 'Thamel, Kathmandu',
    address: 'Chhaya Center, Thamel, Kathmandu',
    halls: ['Audi 1 (Dolby Atmos)', 'Audi 2'],
    screens: 2,
    facilities: ['Dolby Atmos', 'Luxury Lounge'],
  },
  {
    id: 'fcube-kltower',
    name: 'FCube Cinemas — KL Tower',
    city: 'Kathmandu',
    location: 'Chabahil, Kathmandu',
    address: 'KL Tower, Chabahil, Kathmandu',
    halls: ['Cube 1 (3D)', 'Cube 2', 'Cube 3'],
    screens: 3,
    facilities: ['3D Silver Screen', 'Dolby Surround'],
  },
  {
    id: 'ini-lotse',
    name: 'INI Cinemas — Lotse Mall',
    city: 'Kathmandu',
    location: 'Gongabu, New Buspark, Kathmandu',
    address: 'Lotse Mall, Gongabu, Kathmandu',
    halls: ['Audi 1 (Laser)', 'Audi 2'],
    screens: 2,
    facilities: ['4K Laser', 'Couple Loungers'],
  },
  {
    id: 'one-eyeplex',
    name: 'One Cinemas — Eyeplex Mall',
    city: 'Kathmandu',
    location: 'New Baneshwor, Kathmandu',
    address: 'Eyeplex Mall, New Baneshwor, Kathmandu',
    halls: ['Screen 1 (Dolby Atmos)', 'Screen 2'],
    screens: 2,
    facilities: ['Dolby Atmos', 'Recliner Rows'],
  },
  {
    id: 'ranjana-cineplex',
    name: 'Ranjana Cineplex',
    city: 'Kathmandu',
    location: 'New Road, Kathmandu',
    address: 'Ranjana Trade Centre, New Road, Kathmandu',
    halls: ['Hall 1 (4K Dolby)', 'Hall 2', 'Hall 3'],
    screens: 3,
    facilities: ['4K Laser', 'Heritage Multiplex'],
  },
  {
    id: 'qfx-bhaktapur',
    name: 'QFX Cinemas — Bhaktapur',
    city: 'Bhaktapur',
    location: 'Suryabinayak, Bhaktapur',
    address: 'Suryabinayak Chowk, Bhaktapur',
    halls: ['Audi 1 (3D)', 'Audi 2'],
    screens: 2,
    facilities: ['3D Projection', 'Araniko Highway Access'],
  },
  {
    id: 'qfx-pokhara',
    name: 'QFX Cinemas — Pokhara Trade Mall',
    city: 'Pokhara',
    location: 'Chipledhunga, Pokhara',
    address: 'Pokhara Trade Mall, Chipledhunga, Pokhara',
    halls: ['Audi 1 (3D Laser)', 'Audi 2'],
    screens: 2,
    facilities: ['3D Laser', 'Dolby 7.1'],
  },
  {
    id: 'midtown-pokhara',
    name: 'Midtown Cinemas',
    city: 'Pokhara',
    location: 'Sabhagriha Chowk, Pokhara',
    address: 'Sabhagriha Chowk, Pokhara',
    halls: ['Screen 1', 'Screen 2'],
    screens: 2,
    facilities: ['Dolby Surround', 'VIP Balcony'],
  },
  {
    id: 'qfx-jalma',
    name: 'QFX Cinemas — Jalma',
    city: 'Chitwan',
    location: 'Narayangarh, Bharatpur, Chitwan',
    address: 'Narayangarh, Bharatpur, Chitwan',
    halls: ['Audi 1', 'Audi 2'],
    screens: 2,
    facilities: ['Dolby Digital', 'Family Seating'],
  },
];

export const MOVIES = [
  {
    id: 'np-1',
    title: 'Ka Kaa Ki Kii',
    tagline: 'New Release • Nepali Social Comedy Drama',
    description:
      'A witty contemporary Nepali comedy-drama exploring family dynamics, ambition, and everyday life in Kathmandu.',
    genre: 'Comedy / Social Drama',
    duration: '2h 29m',
    rating: 'PG',
    score: 8.8,
    language: 'Nepali',
    releaseDate: 'Now Showing',
    isNewRelease: true,
    formats: ['2D', 'Dolby Atmos'],
    poster:
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1400&q=80',
    fallbackPoster: buildPosterDataUri('KA KAA KI KII', 'NEPALI • COMEDY DRAMA', '#e11d48', '#1e1b4b', 'drama'),
  },
  {
    id: 'np-2',
    title: 'Godzilla Minus Zero',
    tagline: 'New Release • Kaiju Action Spectacle',
    description:
      'Humanity faces an unprecedented colossal threat as cities brace for devastation in an intense Dolby Atmos experience.',
    genre: 'Action / Sci-Fi / Thriller',
    duration: '2h 20m',
    rating: 'PG',
    score: 9.1,
    language: 'Japanese / English',
    releaseDate: 'Now Showing',
    isNewRelease: true,
    formats: ['Dolby Atmos', '3D Laser'],
    poster:
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1400&q=80',
    fallbackPoster: buildPosterDataUri('GODZILLA MINUS ZERO', 'ACTION • THRILLER', '#0284c7', '#090d16', 'scifi'),
  },
  {
    id: 'np-3',
    title: 'Gunmaaster G9',
    tagline: 'New Release • High-Octane Action Thriller',
    description:
      'An undercover operative races against time across borders in a stylish, adrenaline-fueled action thriller.',
    genre: 'Action / Drama / Romance',
    duration: '2h 00m',
    rating: 'A',
    score: 8.4,
    language: 'Hindi',
    releaseDate: 'Now Showing',
    isNewRelease: true,
    formats: ['2D', 'Dolby 7.1'],
    poster:
      'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1400&q=80',
    fallbackPoster: buildPosterDataUri('GUNMAASTER G9', 'HINDI • ACTION THRILLER', '#d97706', '#18181b', 'action'),
  },
  {
    id: 'np-4',
    title: 'Batulo Jun',
    tagline: 'Super Hit • Nepali Romantic Drama',
    description:
      'Under a full Himalayan moon, two paths cross in an emotional story of love, distance, and destiny.',
    genre: 'Love Story / Drama',
    duration: '2h 32m',
    rating: 'U',
    score: 8.9,
    language: 'Nepali',
    releaseDate: 'Super Hit',
    isNewRelease: false,
    formats: ['2D', 'Dolby Atmos'],
    poster:
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=80',
    fallbackPoster: buildPosterDataUri('BATULO JUN', 'NEPALI • ROMANTIC DRAMA', '#7c3aed', '#0f172a', 'drama'),
  },
  {
    id: 'np-5',
    title: 'Ramayana: Rise of Legend (3D)',
    tagline: 'Super Hit • Epic Mythological Adventure',
    description:
      'The timeless epic brought to the big screen with grand visual effects, orchestral score, and 3D laser projection.',
    genre: 'Epic / Adventure / Fantasy',
    duration: '3h 28m',
    rating: 'U',
    score: 9.0,
    language: 'Hindi',
    releaseDate: 'Super Hit',
    isNewRelease: false,
    formats: ['3D Laser', 'Dolby Atmos'],
    poster:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=80',
    fallbackPoster: buildPosterDataUri('RAMAYANA: RISE OF LEGEND', 'HINDI • 3D EPIC FANTASY', '#ea580c', '#1c1917', 'action'),
  },
  {
    id: 'np-6',
    title: 'Kabaddi 5: After The Final Match',
    tagline: 'Super Hit • Nepali Blockbuster Franchise',
    description:
      'The beloved gang returns with fresh rivalries, humor, and heartfelt moments in the fifth chapter of Nepal’s iconic franchise.',
    genre: 'Drama / Romance / Comedy',
    duration: '2h 25m',
    rating: 'U',
    score: 8.7,
    language: 'Nepali',
    releaseDate: 'Super Hit',
    isNewRelease: false,
    formats: ['2D', 'Dolby 7.1'],
    poster:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1400&q=80',
    fallbackPoster: buildPosterDataUri('KABADDI 5', 'AFTER THE FINAL MATCH', '#059669', '#064e3b', 'drama'),
  },
  {
    id: 'np-7',
    title: 'Aa Bata Aama 2',
    tagline: 'Family Entertainer • Emotional Nepali Drama',
    description:
      'A touching tribute to motherhood and sacrifice that resonates with audiences across generations.',
    genre: 'Drama / Family',
    duration: '2h 37m',
    rating: 'PG',
    score: 8.6,
    language: 'Nepali',
    releaseDate: 'Now Showing',
    isNewRelease: false,
    formats: ['2D'],
    poster:
      'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1400&q=80',
    fallbackPoster: buildPosterDataUri('AA BATA AAMA 2', 'NEPALI • FAMILY DRAMA', '#db2777', '#1f1235', 'drama'),
  },
  {
    id: 'np-8',
    title: 'Himalayan Gold',
    tagline: 'High-Altitude Nepali Thriller',
    description:
      'Set in the rugged high-altitude trails of Nepal, a dangerous discovery tests loyalty and survival.',
    genre: 'Thriller / Drama',
    duration: '2h 18m',
    rating: 'A',
    score: 8.3,
    language: 'Nepali',
    releaseDate: 'Now Showing',
    isNewRelease: false,
    formats: ['2D', 'Dolby Atmos'],
    poster:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80',
    fallbackPoster: buildPosterDataUri('HIMALAYAN GOLD', 'NEPALI • THRILLER DRAMA', '#ca8a04', '#1e293b', 'drama'),
  },
];

export const COMING_SOON = [
  {
    id: 'cs-1',
    title: '36 Ko Aankada',
    tagline: 'Releasing Dec 3, 2026 • Starring Pooja Sharma & Rekha Thapa',
    description:
      'Deep family bonds and an intense rivalry between two strong women unfold with unexpected twists.',
    genre: 'Action / Drama / Family',
    duration: '2h 00m',
    rating: 'PG',
    language: 'Nepali',
    releaseDate: '03 Dec 2026',
    formats: ['2D', 'Dolby Atmos'],
    poster:
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1400&q=80',
    fallbackPoster: buildPosterDataUri('36 KO AANKADA', 'RELEASING 03 DEC 2026', '#9333ea', '#0f172a', 'action'),
  },
  {
    id: 'cs-2',
    title: 'Sindure Jatra',
    tagline: 'Releasing Dec 4, 2026 • Directed by Saroj Poudel',
    description:
      'Starring Bijay Baral and Anjana Baraili, a rural Nepali drama exploring love, regret, and redemption.',
    genre: 'Drama',
    duration: '2h 15m',
    rating: 'PG',
    language: 'Nepali',
    releaseDate: '04 Dec 2026',
    formats: ['2D'],
    poster:
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=80',
    fallbackPoster: buildPosterDataUri('SINDURE JATRA', 'RELEASING 04 DEC 2026', '#dc2626', '#1e1b4b', 'drama'),
  },
  {
    id: 'cs-3',
    title: 'Dune: Part Three (3D)',
    tagline: 'Releasing Dec 18, 2026 • Directed by Denis Villeneuve',
    description:
      'Emperor Paul Atreides faces political plots and a galaxy-wide holy war on Arrakis.',
    genre: 'Sci-Fi / Adventure / Drama',
    duration: '2h 45m',
    rating: 'PG-13',
    language: 'English',
    releaseDate: '18 Dec 2026',
    formats: ['3D Laser', 'Dolby Atmos'],
    poster:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1400&q=80',
    fallbackPoster: buildPosterDataUri('DUNE: PART THREE', 'RELEASING 18 DEC 2026', '#b45309', '#1c1917', 'scifi'),
  },
  {
    id: 'cs-4',
    title: 'Avengers: Doomsday',
    tagline: 'Releasing Dec 18, 2026 • Global 3D & Dolby Atmos Event',
    description:
      'Earth’s mightiest heroes confront a multiversal threat in the next monumental chapter.',
    genre: 'Superhero / Sci-Fi',
    duration: '2h 50m',
    rating: 'PG-13',
    language: 'English',
    releaseDate: '18 Dec 2026',
    formats: ['3D Laser', 'Dolby Atmos'],
    poster:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80',
    fallbackPoster: buildPosterDataUri('AVENGERS: DOOMSDAY', 'RELEASING 18 DEC 2026', '#16a34a', '#090d16', 'scifi'),
  },
];

export const THEATERS = NEPAL_CINEMAS;

export const SHOWTIMES = [
  {
    id: 'st-1',
    movieId: 'np-1',
    theaterId: 'qfx-labim',
    hall: 'Audi 1 (Dolby Atmos)',
    time: '11:30 AM (Morning)',
    format: 'Dolby Atmos',
    price: 500,
  },
  {
    id: 'st-2',
    movieId: 'np-2',
    theaterId: 'big-movies-citycentre',
    hall: 'Audi 1 (4K Laser)',
    time: '2:45 PM',
    format: '4K Laser',
    price: 500,
  },
  {
    id: 'st-3',
    movieId: 'np-4',
    theaterId: 'qfx-civil',
    hall: 'Audi 1 (Premium)',
    time: '6:15 PM',
    format: 'Dolby 7.1',
    price: 500,
  },
  {
    id: 'st-4',
    movieId: 'np-5',
    theaterId: 'qfx-chhaya',
    hall: 'Audi 1 (Dolby Atmos)',
    time: '9:15 PM (Night)',
    format: '3D Laser',
    price: 500,
  },
];

export function getSeededOccupiedSeats(...args) {
  const keyString = args.filter(Boolean).join('-') || 'default-showtime';
  const pool = [
    'B4', 'B5', 'C6', 'C7', 'D4', 'D5', 'D8', 'E3', 'E4', 'E9', 'E10',
    'F5', 'F6', 'F7', 'G4', 'G5', 'G8', 'H6', 'H7',
  ];
  let hash = 0;
  for (let i = 0; i < keyString.length; i++) {
    hash = (hash * 31 + keyString.charCodeAt(i)) % 997;
  }
  return pool.filter((_, idx) => (hash + idx * 7) % 3 === 0);
}

export const movies = MOVIES;
export default MOVIES;