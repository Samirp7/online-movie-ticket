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
    halls: ['Audi 1 (Premiere)', 'Audi 2', 'Audi 3'],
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
    id: '1',
    title: 'Purna Bahadur Ko Sarangi',
    tagline: 'A father’s melody across the hills of Nepal.',
    description:
      'An emotional musical drama following a Gandharva musician striving to educate his son while preserving Nepal’s folk heritage.',
    genre: 'Drama / Musical',
    duration: '2h 32m',
    rating: 'PG',
    score: 9.2,
    language: 'Nepali',
    releaseDate: 'Now Showing',
    formats: ['Dolby Atmos', '2D'],
    poster:
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: '2',
    title: 'Interstellar: 70mm Laser Special',
    tagline: 'Mankind was born on Earth. It was never meant to die here.',
    description:
      'A team of explorers travels through a wormhole in space in an attempt to ensure humanity’s survival.',
    genre: 'Sci-Fi / Adventure',
    duration: '2h 49m',
    rating: 'PG-13',
    score: 9.5,
    language: 'English',
    releaseDate: 'Now Showing',
    formats: ['4K Laser', 'Dolby Atmos'],
    poster:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: '3',
    title: 'Chhakka Panja 5',
    tagline: 'Satire, laughter, and family chaos return.',
    description:
      'A sharp social comedy tackling bureaucracy, relationships, and everyday life in contemporary Kathmandu.',
    genre: 'Comedy / Social Drama',
    duration: '2h 25m',
    rating: 'U',
    score: 8.6,
    language: 'Nepali',
    releaseDate: 'Now Showing',
    formats: ['2D', 'Dolby 7.1'],
    poster:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: '4',
    title: 'Dune: Part Two (Dolby Atmos)',
    tagline: 'Long live the fighters.',
    description:
      'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    genre: 'Sci-Fi / Action',
    duration: '2h 46m',
    rating: 'PG-13',
    score: 9.1,
    language: 'English',
    releaseDate: 'Now Showing',
    formats: ['3D Laser', 'Dolby Atmos'],
    poster:
      'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1400&q=80',
  },
];

export const COMING_SOON = [
  {
    id: 'cs-1',
    title: 'Kabaddi 5: The Final Match',
    tagline: 'One last raid in Mustang.',
    description:
      'Kaji and his friends reunite in Upper Mustang for a high-stakes wedding and an unforgettable rivalry.',
    genre: 'Comedy / Romance',
    duration: '2h 20m',
    rating: 'PG',
    language: 'Nepali',
    releaseDate: 'Next Friday',
    formats: ['2D', 'Dolby Atmos'],
    poster:
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'cs-2',
    title: 'Avatar: Fire and Ash (3D Laser)',
    tagline: 'Return to Pandora in High Frame Rate 3D.',
    description:
      'Jake Sully and Neytiri encounter the Ash People, a fierce Na’vi clan living near volcanic regions of Pandora.',
    genre: 'Sci-Fi / Fantasy',
    duration: '3h 05m',
    rating: 'PG-13',
    language: 'English',
    releaseDate: 'Coming Soon',
    formats: ['3D Laser', 'Dolby Atmos'],
    poster:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    backdrop:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=80',
  },
];

export const THEATERS = NEPAL_CINEMAS;

export const SHOWTIMES = [
  {
    id: 'st-1',
    movieId: '1',
    theaterId: 'qfx-labim',
    hall: 'Audi 1 (Dolby Atmos)',
    time: '11:30 AM (Morning)',
    format: 'Dolby Atmos',
    price: 500,
  },
  {
    id: 'st-2',
    movieId: '1',
    theaterId: 'big-movies-citycentre',
    hall: 'Audi 1 (4K Laser)',
    time: '2:45 PM',
    format: '4K Laser',
    price: 500,
  },
  {
    id: 'st-3',
    movieId: '2',
    theaterId: 'qfx-chhaya',
    hall: 'Audi 1 (Dolby Atmos)',
    time: '6:15 PM',
    format: 'Dolby Atmos',
    price: 500,
  },
  {
    id: 'st-4',
    movieId: '3',
    theaterId: 'qfx-pokhara',
    hall: 'Audi 1 (3D Laser)',
    time: '9:15 PM (Night)',
    format: '3D Laser',
    price: 500,
  },
  {
    id: 'st-5',
    movieId: '4',
    theaterId: 'one-eyeplex',
    hall: 'Screen 1 (Dolby Atmos)',
    time: '6:15 PM',
    format: 'Dolby Atmos',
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