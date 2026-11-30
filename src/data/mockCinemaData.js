export const THEATERS = [
  { id: 'downtown-imax', name: 'CineView Downtown IMAX', city: 'Downtown', halls: 8 },
  { id: 'midtown-lux', name: 'CineView Midtown Luxury', city: 'Midtown', halls: 6 },
  { id: 'westside-plex', name: 'CineView Westside Multiplex', city: 'Westside', halls: 10 },
];

export const SEAT_TIERS = {
  FRONT: {
    id: 'FRONT',
    label: 'Standard Front',
    rows: ['A', 'B', 'C'],
    price: 10,
    colorClass: 'bg-sky-500/20 border-sky-400/50 text-sky-200 hover:bg-sky-500/35',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  },
  PRIME: {
    id: 'PRIME',
    label: 'Prime Center',
    rows: ['D', 'E', 'F', 'G'],
    price: 14,
    colorClass: 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/35',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  },
  VIP: {
    id: 'VIP',
    label: 'VIP Recliner',
    rows: ['H', 'I'],
    price: 18,
    colorClass: 'bg-amber-500/20 border-amber-400/50 text-amber-200 hover:bg-amber-500/35',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
};

export const MOVIES = [
  {
    id: 'astral-horizon',
    title: 'Astral Horizon',
    tagline: 'Beyond the event horizon, memory is the only gravity.',
    genre: 'Sci-Fi',
    rating: 'PG-13',
    duration: '2h 28m',
    score: '9.1',
    director: 'Elena Vance',
    language: 'English • IMAX Laser',
    theme: 'scifi',
    accent: '#38bdf8',
    secondary: '#818cf8',
    synopsis:
      'A deep-space navigator stranded near a binary black hole discovers that incoming distress signals are transmissions from her own crew forty years in the future.',
    featured: true,
  },
  {
    id: 'neon-requiem',
    title: 'Neon Requiem',
    tagline: 'Every memory in New Kowloon has a price tag.',
    genre: 'Cyberpunk',
    rating: 'R',
    duration: '2h 14m',
    score: '8.8',
    director: 'Kenji Takahashi',
    language: 'English / Japanese • Dolby Atmos',
    theme: 'cyberpunk',
    accent: '#f43f5e',
    secondary: '#c084fc',
    synopsis:
      'In a rain-drenched megacity of 2089, a rogue memory archivist uncovers a corporate syndicate rewriting the alibis of the city elite.',
    featured: false,
  },
  {
    id: 'velvet-alibi',
    title: 'The Velvet Alibi',
    tagline: 'One midnight train. Seven suspects. Zero witnesses.',
    genre: 'Thriller',
    rating: 'PG-13',
    duration: '2h 02m',
    score: '8.5',
    director: 'Marcus Sterling',
    language: 'English • 4K Digital',
    theme: 'noir',
    accent: '#f59e0b',
    secondary: '#ef4444',
    synopsis:
      'When a renowned art forger vanishes aboard an overnight alpine express, a retired detective must untangle a web of forged identities before sunrise.',
    featured: false,
  },
  {
    id: 'abyssal-echo',
    title: 'Abyssal Echo',
    tagline: 'Seven miles down, something answered back.',
    genre: 'Action',
    rating: 'PG-13',
    duration: '2h 19m',
    score: '8.4',
    director: 'Sora Lindqvist',
    language: 'English • IMAX 3D',
    theme: 'ocean',
    accent: '#2dd4bf',
    secondary: '#0284c7',
    synopsis:
      'An international trench-rescue team battles crushing pressure and bioluminescent predators after an experimental research station loses contact in the Mariana Trench.',
    featured: false,
  },
  {
    id: 'solstice-harbor',
    title: 'Letters from Solstice Harbor',
    tagline: 'Some promises survive across decades.',
    genre: 'Drama',
    rating: 'PG',
    duration: '1h 56m',
    score: '8.9',
    director: 'Clara Moreau',
    language: 'English / French • Dolby Digital',
    theme: 'romance',
    accent: '#fb923c',
    secondary: '#f472b6',
    synopsis:
      'Restoring a coastal lighthouse in Maine, an architect uncovers a box of unsent postcards linking two families across fifty summers.',
    featured: false,
  },
  {
    id: 'clockwork-sky',
    title: 'The Clockwork Sky',
    tagline: 'Wind up your courage and take flight.',
    genre: 'Animation',
    rating: 'PG',
    duration: '1h 48m',
    score: '9.2',
    director: 'Mateo Rivera',
    language: 'English • Dolby Vision',
    theme: 'animation',
    accent: '#a78bfa',
    secondary: '#34d399',
    synopsis:
      'A young apprentice watchmaker builds a brass airship to rescue her grandfather from a floating archipelago ruled by cloud pirates.',
    featured: false,
  },
];

export const COMING_SOON = [
  {
    id: 'chronos-protocol',
    title: 'Chronos Protocol',
    genre: 'Sci-Fi',
    releaseDate: 'Dec 18, 2026',
    director: 'Denis K.',
    theme: 'scifi',
    accent: '#60a5fa',
    secondary: '#34d399',
  },
  {
    id: 'crimson-symphony',
    title: 'Crimson Symphony',
    genre: 'Thriller',
    releaseDate: 'Jan 09, 2027',
    director: 'Aria Chen',
    theme: 'noir',
    accent: '#f87171',
    secondary: '#fbbf24',
  },
  {
    id: 'starlight-odyssey',
    title: 'Starlight Odyssey',
    genre: 'Animation',
    releaseDate: 'Feb 14, 2027',
    director: 'Luca Moretti',
    theme: 'animation',
    accent: '#c084fc',
    secondary: '#38bdf8',
  },
];

export const SHOWTIMES = [
  { id: 'st-1030', time: '10:30 AM', hall: 'Audi 1 • IMAX Laser', format: 'IMAX 2D', available: 86 },
  { id: 'st-1345', time: '01:45 PM', hall: 'Audi 2 • Dolby Atmos', format: 'Dolby Atmos', available: 74 },
  { id: 'st-1715', time: '05:15 PM', hall: 'Audi 1 • IMAX Laser', format: 'IMAX 3D', available: 62 },
  { id: 'st-2030', time: '08:30 PM', hall: 'Audi 3 • Luxe Recliner', format: '4K Laser', available: 54 },
  { id: 'st-2315', time: '11:15 PM', hall: 'Audi 2 • Dolby Atmos', format: 'Dolby Atmos', available: 91 },
];

export const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
export const COLS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export function getTierForRow(rowLetter) {
  if (SEAT_TIERS.FRONT.rows.includes(rowLetter)) return SEAT_TIERS.FRONT;
  if (SEAT_TIERS.VIP.rows.includes(rowLetter)) return SEAT_TIERS.VIP;
  return SEAT_TIERS.PRIME;
}

export function getSeededOccupiedSeats(showtimeId = 'st-1715') {
  const presets = {
    'st-1030': ['D5', 'D6', 'E6', 'E7', 'F4', 'F5', 'G8', 'G9', 'H6', 'H7'],
    'st-1345': ['C4', 'C5', 'D7', 'D8', 'E5', 'E6', 'E7', 'E8', 'F6', 'F7', 'G5', 'G6', 'H4', 'H5', 'I6', 'I7'],
    'st-1715': ['B6', 'B7', 'D4', 'D5', 'D6', 'E5', 'E6', 'E9', 'E10', 'F3', 'F4', 'F7', 'F8', 'G6', 'G7', 'H5', 'H6', 'H8', 'H9', 'I5', 'I6'],
    'st-2030': ['C6', 'C7', 'D3', 'D4', 'D8', 'D9', 'E4', 'E5', 'E6', 'E7', 'F5', 'F6', 'F9', 'F10', 'G4', 'G5', 'G7', 'G8', 'H6', 'H7', 'I7', 'I8'],
    'st-2315': ['E6', 'E7', 'F6', 'F7', 'G6', 'G7', 'H6', 'H7'],
  };
  return presets[showtimeId] || presets['st-1715'];
}
