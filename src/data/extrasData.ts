export type ExtraCategoryId = 'cut' | 'memes';

export interface ExtraCategory {
  id: ExtraCategoryId;
  romanNumeral: string;
  name: string;
  shortName: string;
  tagline: string;
  playlistId: string;
  accent: string;
  accentSecondary: string;
  glow: string;
  bgTint: string;
}

export interface ExtraVideo {
  number: number;
  videoId: string;
  title: string;
  duration: string;
  creator: string;
  categoryId: ExtraCategoryId;
}

export const EXTRA_CATEGORIES: ExtraCategory[] = [
  {
    id: 'cut',
    romanNumeral: 'I',
    name: 'Canciones descartadas',
    shortName: 'Descartadas',
    tagline: 'Fragmentos y canciones cortadas durante el desarrollo de EPIC: The Musical',
    playlistId: 'PLVNAZM1QdQIc',
    accent: '#D4A86A',
    accentSecondary: '#8E6235',
    glow: 'rgba(212, 168, 106, 0.22)',
    bgTint: 'rgba(142, 98, 53, 0.18)',
  },
  {
    id: 'memes',
    romanNumeral: 'II',
    name: 'Memes',
    shortName: 'Memes',
    tagline: 'Animatics humorísticos, bromas y momentos fuera de canon',
    playlistId: 'PLGxHXXIyph1M',
    accent: '#D9896C',
    accentSecondary: '#944339',
    glow: 'rgba(217, 137, 108, 0.22)',
    bgTint: 'rgba(148, 67, 57, 0.18)',
  },
];

export const EXTRA_CATEGORY_MAP: Record<ExtraCategoryId, ExtraCategory> = EXTRA_CATEGORIES.reduce(
  (acc, category) => {
    acc[category.id] = category;
    return acc;
  },
  {} as Record<ExtraCategoryId, ExtraCategory>,
);

export const EXTRAS: ExtraVideo[] = [
  // Canciones descartadas
  { number: 1, videoId: 'E9HVgvOYWMk', title: 'Aeolus Cut Song', duration: '1:14', creator: 'gigi', categoryId: 'cut' },
  { number: 2, videoId: 'Sb8100cTAWg', title: 'Elpenor', duration: '0:29', creator: 'gigi', categoryId: 'cut' },
  { number: 3, videoId: 'YltKfJmGA0w', title: 'Appetite', duration: '0:51', creator: 'gigi', categoryId: 'cut' },
  { number: 4, videoId: 'B0YItGDGW40', title: 'Need Her To Be Mine', duration: '0:41', creator: 'gigi', categoryId: 'cut' },

  // Memes
  { number: 5, videoId: '0d6DBhYxoP8', title: 'Monster (April Fools)', duration: '0:18', creator: 'gigi', categoryId: 'memes' },
  { number: 6, videoId: '3mSe_a7SRLI', title: 'No Longer You (Merry Christmas!)', duration: '0:17', creator: 'gigi', categoryId: 'memes' },
  { number: 7, videoId: '56ux_-ekLtw', title: 'Love in Paradise', duration: '0:06', creator: 'gigi', categoryId: 'memes' },
  { number: 8, videoId: 'SasHHPIuqts', title: 'Hermes in God Games', duration: '0:54', creator: 'gigi', categoryId: 'memes' },
];

export function getExtraYouTubeWatchUrl(videoId: string, categoryId: ExtraCategoryId): string {
  const playlistId = EXTRA_CATEGORY_MAP[categoryId].playlistId;
  return `https://www.youtube.com/watch?v=${videoId}&list=${playlistId}`;
}

export function getExtrasTotalDurationLabel(): string {
  const totalSeconds = EXTRAS.reduce((sum, item) => {
    const [m, s] = item.duration.split(':').map(Number);
    return sum + m * 60 + s;
  }, 0);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return seconds > 0 ? `${minutes} min ${seconds} s` : `${minutes} min`;
}
