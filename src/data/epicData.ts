export type SagaId =
  | 'troy'
  | 'cyclops'
  | 'ocean'
  | 'circe'
  | 'underworld'
  | 'thunder'
  | 'wisdom'
  | 'vengeance'
  | 'ithaca';

export interface Saga {
  id: SagaId;
  romanNumeral: string;
  name: string;
  shortName: string;
  location: string;
  act: 1 | 2;
  tagline: string;
  songRange: string;
  accent: string;
  accentSecondary: string;
  glow: string;
  bgTint: string;
}

export interface Song {
  number: number;
  videoId: string;
  title: string;
  duration: string;
  creator: string;
  sagaId: SagaId;
  hasSpanishSub: boolean;
}

export const PLAYLIST_ID = 'PLXrgz4aJiBDE';
export const PLAYLIST_URL = `https://www.youtube.com/playlist?list=${PLAYLIST_ID}`;

export const SAGAS: Saga[] = [
  {
    id: 'troy',
    romanNumeral: 'I',
    name: 'The Troy Saga',
    shortName: 'Troy',
    location: 'Troya',
    act: 1,
    tagline: 'La caída de Troya y el inicio del regreso a casa',
    songRange: '01–05',
    accent: '#DDA150',
    accentSecondary: '#B85A2B',
    glow: 'rgba(221, 161, 80, 0.22)',
    bgTint: 'rgba(184, 90, 43, 0.17)',
  },
  {
    id: 'cyclops',
    romanNumeral: 'II',
    name: 'The Cyclops Saga',
    shortName: 'Cyclops',
    location: 'Caverna de Polifemo',
    act: 1,
    tagline: 'La caverna de Polifemo y el precio de la misericordia',
    songRange: '06–09',
    accent: '#E06B66',
    accentSecondary: '#9E322C',
    glow: 'rgba(224, 107, 102, 0.22)',
    bgTint: 'rgba(158, 50, 44, 0.20)',
  },
  {
    id: 'ocean',
    romanNumeral: 'III',
    name: 'The Ocean Saga',
    shortName: 'Ocean',
    location: 'Mar Egeo',
    act: 1,
    tagline: 'La tormenta de Eolo y la ira implacable de Poseidón',
    songRange: '10–13',
    accent: '#63B4CF',
    accentSecondary: '#296E8A',
    glow: 'rgba(99, 180, 207, 0.22)',
    bgTint: 'rgba(41, 110, 138, 0.22)',
  },
  {
    id: 'circe',
    romanNumeral: 'IV',
    name: 'The Circe Saga',
    shortName: 'Circe',
    location: 'Isla de Eea',
    act: 1,
    tagline: 'Magia, hechizos y la isla de la diosa Circe',
    songRange: '14–17',
    accent: '#C98BB9',
    accentSecondary: '#C8A24E',
    glow: 'rgba(201, 139, 185, 0.22)',
    bgTint: 'rgba(122, 62, 110, 0.20)',
  },
  {
    id: 'underworld',
    romanNumeral: 'V',
    name: 'The Underworld Saga',
    shortName: 'Underworld',
    location: 'Río Estigia',
    act: 1,
    tagline: 'Voces del Inframundo y la profecía de Tiresias',
    songRange: '18–20',
    accent: '#78B8AB',
    accentSecondary: '#587478',
    glow: 'rgba(120, 184, 171, 0.20)',
    bgTint: 'rgba(54, 102, 96, 0.20)',
  },
  {
    id: 'thunder',
    romanNumeral: 'VI',
    name: 'The Thunder Saga',
    shortName: 'Thunder',
    location: 'Estrecho de Escila',
    act: 2,
    tagline: 'Sirenas, Escila, motín y el juicio de Zeus',
    songRange: '21–25',
    accent: '#E5C365',
    accentSecondary: '#7B6FA3',
    glow: 'rgba(229, 195, 101, 0.22)',
    bgTint: 'rgba(116, 94, 150, 0.18)',
  },
  {
    id: 'wisdom',
    romanNumeral: 'VII',
    name: 'The Wisdom Saga',
    shortName: 'Wisdom',
    location: 'Olimpo y Ogigia',
    act: 2,
    tagline: 'Telémaco, Calipso y los Juegos de los Dioses',
    songRange: '26–30',
    accent: '#86ABD4',
    accentSecondary: '#BFC8D4',
    glow: 'rgba(134, 171, 212, 0.22)',
    bgTint: 'rgba(58, 92, 140, 0.21)',
  },
  {
    id: 'vengeance',
    romanNumeral: 'VIII',
    name: 'The Vengeance Saga',
    shortName: 'Vengeance',
    location: 'Tempestad',
    act: 2,
    tagline: 'El último obstáculo contra el dios de los mares',
    songRange: '31–35',
    accent: '#5EB5A6',
    accentSecondary: '#B84A42',
    glow: 'rgba(94, 181, 166, 0.22)',
    bgTint: 'rgba(124, 44, 44, 0.18)',
  },
  {
    id: 'ithaca',
    romanNumeral: 'IX',
    name: 'The Ithaca Saga',
    shortName: 'Ithaca',
    location: 'Ítaca',
    act: 2,
    tagline: 'El regreso del rey y el reencuentro en Ítaca',
    songRange: '36–40',
    accent: '#DF7A78',
    accentSecondary: '#D8A24A',
    glow: 'rgba(223, 122, 120, 0.22)',
    bgTint: 'rgba(148, 52, 60, 0.20)',
  },
];

export const SAGA_MAP: Record<SagaId, Saga> = SAGAS.reduce(
  (acc, saga) => {
    acc[saga.id] = saga;
    return acc;
  },
  {} as Record<SagaId, Saga>,
);

export const SONGS: Song[] = [
  // Acto I — The Troy Saga
  { number: 1, videoId: '-kyHdIDiVFo', title: 'The Horse and the Infant', duration: '3:50', creator: 'PIC0', sagaId: 'troy', hasSpanishSub: true },
  { number: 2, videoId: 'QReVR5h6EAg', title: 'Just a Man', duration: '2:28', creator: 'Nicole', sagaId: 'troy', hasSpanishSub: true },
  { number: 3, videoId: 'vET9-_BD9xY', title: 'Full Speed Ahead', duration: '3:05', creator: '꧁ᴛᴀᴄᴏsᴅᴇʙᴀɴᴀɴᴀ꧂', sagaId: 'troy', hasSpanishSub: true },
  { number: 4, videoId: 'bKMgFJq88Is', title: 'Open Arms', duration: '3:26', creator: 'formerly human', sagaId: 'troy', hasSpanishSub: false },
  { number: 5, videoId: 'y9d5y5byCcw', title: 'Warrior of the Mind', duration: '3:31', creator: 'ɴᴏᴀʜ ɴᴏᴛ ꜰᴏᴜɴᴅ🚷', sagaId: 'troy', hasSpanishSub: true },

  // Acto I — The Cyclops Saga
  { number: 6, videoId: 'pQozmZ0FITQ', title: 'Polyphemus', duration: '3:46', creator: 'shootingstars', sagaId: 'cyclops', hasSpanishSub: true },
  { number: 7, videoId: 'zG6--6DE_LE', title: 'Survive', duration: '3:22', creator: 'Sirell', sagaId: 'cyclops', hasSpanishSub: false },
  { number: 8, videoId: '_I657h4Ibxo', title: 'Remember Them', duration: '4:09', creator: 'WolfyTheWitch', sagaId: 'cyclops', hasSpanishSub: false },
  { number: 9, videoId: 'w2TPBnAcJMI', title: 'My Goodbye', duration: '3:19', creator: 'WolfyTheWitch', sagaId: 'cyclops', hasSpanishSub: false },

  // Acto I — The Ocean Saga
  { number: 10, videoId: 'ABjqug-xNxU', title: 'Storm', duration: '2:42', creator: 'Sirell', sagaId: 'ocean', hasSpanishSub: false },
  { number: 11, videoId: 'aCy8f96G2v0', title: 'Luck Runs Out', duration: '3:30', creator: 'Crashite', sagaId: 'ocean', hasSpanishSub: false },
  { number: 12, videoId: 'UGYny6uI2bA', title: 'Keep Your Friends Close', duration: '4:21', creator: 'gigi', sagaId: 'ocean', hasSpanishSub: false },
  { number: 13, videoId: 'skVSbITX4kY', title: 'Ruthlessness', duration: '4:54', creator: 'gigi', sagaId: 'ocean', hasSpanishSub: false },

  // Acto I — The Circe Saga
  { number: 14, videoId: 'tso8nSWnENM', title: 'Puppeteer', duration: '4:21', creator: 'gigi', sagaId: 'circe', hasSpanishSub: false },
  { number: 15, videoId: 'jgeDpwI9tN4', title: "Wouldn't You Like", duration: '3:04', creator: 'Orange', sagaId: 'circe', hasSpanishSub: false },
  { number: 16, videoId: 'khS-p6-Qwx0', title: 'Done For', duration: '3:05', creator: 'Smoolio', sagaId: 'circe', hasSpanishSub: false },
  { number: 17, videoId: 'NM_Kg0I29Bs', title: 'There Are Other Ways', duration: '3:45', creator: 'gigi', sagaId: 'circe', hasSpanishSub: false },

  // Acto I — The Underworld Saga
  { number: 18, videoId: 'PbVJaMIrQ7g', title: 'The Underworld', duration: '4:39', creator: 'clover', sagaId: 'underworld', hasSpanishSub: false },
  { number: 19, videoId: 'p_3IGTwcRik', title: 'No Longer You', duration: '2:56', creator: 'Ximena Natzel', sagaId: 'underworld', hasSpanishSub: false },
  { number: 20, videoId: 'qYDms9Z-02A', title: 'Monster', duration: '3:53', creator: 'gigi', sagaId: 'underworld', hasSpanishSub: false },

  // Acto II — The Thunder Saga
  { number: 21, videoId: 'h84fYAsvsco', title: 'Suffering', duration: '2:50', creator: 'gigi', sagaId: 'thunder', hasSpanishSub: false },
  { number: 22, videoId: '9kr6H5oniEM', title: 'Different Beast', duration: '3:30', creator: 'PIC0', sagaId: 'thunder', hasSpanishSub: true },
  { number: 23, videoId: 'aPxjbWbhyPc', title: 'Scylla', duration: '3:18', creator: 'gigi', sagaId: 'thunder', hasSpanishSub: false },
  { number: 24, videoId: 'M0yfRRRLSvc', title: 'Mutiny', duration: '4:55', creator: 'Sirell', sagaId: 'thunder', hasSpanishSub: false },
  { number: 25, videoId: 'gtKNgFftV5Y', title: 'Thunder Bringer', duration: '4:14', creator: 'Neal Illustrator', sagaId: 'thunder', hasSpanishSub: false },

  // Acto II — The Wisdom Saga
  { number: 26, videoId: 'zKWQje-WgR0', title: 'Legendary', duration: '3:18', creator: 'Key libros (Animatic: Duvetbox)', sagaId: 'wisdom', hasSpanishSub: true },
  { number: 27, videoId: 'TvB8YtstoPQ', title: 'Little Wolf', duration: '4:06', creator: 'gigi', sagaId: 'wisdom', hasSpanishSub: false },
  { number: 28, videoId: 'DR26QjyF__g', title: "We'll Be Fine", duration: '2:36', creator: 'gigi', sagaId: 'wisdom', hasSpanishSub: false },
  { number: 29, videoId: '9acSfZGcLZc', title: 'Love in Paradise', duration: '4:09', creator: 'Key libros (Animatic: Duvetbox)', sagaId: 'wisdom', hasSpanishSub: true },
  { number: 30, videoId: 'dA8R3XNdXjQ', title: 'God Games', duration: '5:45', creator: 'gigi', sagaId: 'wisdom', hasSpanishSub: false },

  // Acto II — The Vengeance Saga
  { number: 31, videoId: 'Q5i2-51LS20', title: 'Not Sorry for Loving You', duration: '3:11', creator: 'clover', sagaId: 'vengeance', hasSpanishSub: false },
  { number: 32, videoId: 'zJhJ5E1hK2A', title: 'Dangerous', duration: '3:36', creator: 'Zieru', sagaId: 'vengeance', hasSpanishSub: false },
  { number: 33, videoId: 'PAmy8jhQUmA', title: 'Charybdis', duration: '2:15', creator: 'Rosarix', sagaId: 'vengeance', hasSpanishSub: false },
  { number: 34, videoId: 'HoEjFMwsQ5M', title: 'Get in the Water', duration: '4:20', creator: 'Neal Illustrator', sagaId: 'vengeance', hasSpanishSub: false },
  { number: 35, videoId: 'c2PdWls9Sz8', title: 'Six Hundred Strike', duration: '3:32', creator: 'PIC0', sagaId: 'vengeance', hasSpanishSub: true },

  // Acto II — The Ithaca Saga
  { number: 36, videoId: 'Tp2SSmf2ebo', title: 'The Challenge', duration: '4:11', creator: 'gigi', sagaId: 'ithaca', hasSpanishSub: false },
  { number: 37, videoId: 'XM8k965iEr0', title: 'Hold Them Down', duration: '3:13', creator: 'SharkieePuff !!', sagaId: 'ithaca', hasSpanishSub: false },
  { number: 38, videoId: 'TBfp__LH554', title: 'Odysseus', duration: '5:33', creator: 'Duvetbox', sagaId: 'ithaca', hasSpanishSub: false },
  { number: 39, videoId: 'dHfZ84ytX9Q', title: "I Can't Help but Wonder", duration: '5:01', creator: 'Rochi', sagaId: 'ithaca', hasSpanishSub: false },
  { number: 40, videoId: '8Pup8OHaHn4', title: 'Would You Fall in Love with Me Again', duration: '5:57', creator: 'clover', sagaId: 'ithaca', hasSpanishSub: false },
];

export function formatTrackNumber(num: number): string {
  return num.toString().padStart(2, '0');
}

export type ThumbnailQuality = 'mq' | 'hq' | 'sd' | 'maxres';

export function getThumbnailUrl(videoId: string, quality: ThumbnailQuality = 'mq'): string {
  const filenameMap: Record<ThumbnailQuality, string> = {
    mq: 'mqdefault.jpg',
    hq: 'hqdefault.jpg',
    sd: 'sddefault.jpg',
    maxres: 'maxresdefault.jpg',
  };
  return `https://i.ytimg.com/vi/${videoId}/${filenameMap[quality]}`;
}

export function getYouTubeWatchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}&list=${PLAYLIST_ID}`;
}

export function getTotalDurationLabel(): string {
  const totalSeconds = SONGS.reduce((sum, song) => {
    const [m, s] = song.duration.split(':').map(Number);
    return sum + m * 60 + s;
  }, 0);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  return `${hours} h ${minutes} min`;
}
