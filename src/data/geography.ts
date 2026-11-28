import type { RegionalTower } from '../types/bible';

export interface GeoLineFeature {
  id: string;
  name: string;
  modernName?: string;
  coords: [number, number][]; // [lon, lat]
}

export interface InlandWaterFeature {
  id: string;
  ancientName: string;
  modernName: string;
  polygon: [number, number][]; // [lon, lat]
  labelPos: [number, number];
}

export interface AncientRegionLabel {
  id: string;
  ancientName: string;
  hebrewOrGreek?: string;
  lat: number;
  lon: number;
  minZoom: number;
  maxZoom: number;
}

export interface ModernCityMarker {
  name: string;
  country: string;
  lat: number;
  lon: number;
  minZoom: number;
}

export interface MountainPeak {
  name: string;
  modernName: string;
  elevationM: number;
  lat: number;
  lon: number;
  minZoom: number;
}

export const REGIONAL_TOWERS: RegionalTower[] = [
  {
    id: 'tower-crescent',
    name: 'Tower of the Two Rivers',
    ancientRegion: 'Mesopotamia & Aram',
    modernRegions: 'Iraq, Syria, Southeastern Turkey',
    division: 'pentateuch',
    lat: 33.8,
    lon: 43.2,
    radiusDeg: 7.2,
    bookRangeLabel: 'Genesis · Job · Daniel · Ezekiel',
    description: 'Overlooks the Tigris and Euphrates valley from Ur of the Chaldeans to Haran, Nineveh, and Babylon.',
  },
  {
    id: 'tower-sinai',
    name: 'Tower of the Wilderness',
    ancientRegion: 'Egypt, Goshen & Sinai',
    modernRegions: 'Egypt & Sinai Peninsula',
    division: 'pentateuch',
    lat: 29.2,
    lon: 33.2,
    radiusDeg: 4.8,
    bookRangeLabel: 'Exodus · Leviticus · Numbers · Deuteronomy',
    description: 'Surveys the Nile Delta, the Sea of Reeds, Mount Sinai, and the forty-year wilderness trek.',
  },
  {
    id: 'tower-zion',
    name: 'Tower of Zion',
    ancientRegion: 'Judah, Benjamin & Dead Sea',
    modernRegions: 'Israel, West Bank, Jordan',
    division: 'historical',
    lat: 31.78,
    lon: 35.23,
    radiusDeg: 2.6,
    bookRangeLabel: 'Joshua – Chronicles · Psalms – Song · Prophets',
    description: 'Rises over Jerusalem, Bethlehem, Hebron, Jericho, and the Judean hill country.',
  },
  {
    id: 'tower-galilee',
    name: 'Tower of Galilee',
    ancientRegion: 'Galilee, Samaria & Mount Carmel',
    modernRegions: 'Northern Israel, Southern Lebanon, Golan',
    division: 'gospels',
    lat: 32.82,
    lon: 35.52,
    radiusDeg: 2.4,
    bookRangeLabel: 'Matthew · Mark · Luke · John · 1–2 Kings',
    description: 'Watches over Nazareth, Capernaum, the Sea of Galilee, Mount Carmel, and Caesarea Philippi.',
  },
  {
    id: 'tower-persia',
    name: 'Tower of Susa',
    ancientRegion: 'Persia, Elam & Media',
    modernRegions: 'Western & Southern Iran',
    division: 'major-prophets',
    lat: 32.19,
    lon: 48.25,
    radiusDeg: 5.5,
    bookRangeLabel: 'Esther · Ezra · Nehemiah · Daniel',
    description: 'Covers the royal citadel of Susa and the Persian decrees that returned the exiles to Zion.',
  },
  {
    id: 'tower-anatolia',
    name: 'Tower of Asia Minor',
    ancientRegion: 'Galatia, Asia & Cilicia',
    modernRegions: 'Turkey',
    division: 'acts-paul',
    lat: 38.297,
    lon: 31.189,
    radiusDeg: 6.4,
    bookRangeLabel: 'Acts · Galatians · Ephesians · Colossians · 1–2 Peter',
    description: 'Rises over Pisidian Antioch to map Tarsus, Iconium, Lystra, Ephesus, and the churches of Asia Minor.',
  },
  {
    id: 'tower-aegean',
    name: 'Tower of the Aegean',
    ancientRegion: 'Macedonia, Achaia & Patmos',
    modernRegions: 'Greece & Aegean Sea',
    division: 'general-revelation',
    lat: 38.4,
    lon: 23.8,
    radiusDeg: 4.8,
    bookRangeLabel: '1–2 Corinthians · Philippians · 1–2 Thessalonians · Revelation',
    description: 'Spans Philippi, Thessalonica, Berea, Athens, Corinth, and the island of Patmos.',
  },
  {
    id: 'tower-rome',
    name: 'Tower of the West',
    ancientRegion: 'Italy, Syracuse & Malta',
    modernRegions: 'Italy & Malta',
    division: 'acts-paul',
    lat: 40.822,
    lon: 14.122,
    radiusDeg: 5.4,
    bookRangeLabel: 'Romans · Acts 27–28 · Philemon · 2 Timothy · Hebrews',
    description: 'Anchored at the harbor of Puteoli, charting the sea lane through Crete, Malta, and Syracuse to imperial Rome.',
  },
];

export const BIBLICAL_RIVERS: GeoLineFeature[] = [
  {
    id: 'nile',
    name: 'Nile River (Yeʾor)',
    modernName: 'Nile',
    coords: [
      [32.9, 24.08],
      [32.64, 25.7],
      [31.18, 27.18],
      [30.75, 28.1],
      [31.23, 30.04],
      [31.15, 30.72],
      [31.82, 31.52],
    ],
  },
  {
    id: 'nile-west',
    name: 'Rosetta Branch',
    coords: [
      [31.23, 30.04],
      [30.82, 30.65],
      [30.36, 31.46],
    ],
  },
  {
    id: 'jordan',
    name: 'Jordan River (Yarden)',
    modernName: 'Jordan River',
    coords: [
      [35.65, 33.24],
      [35.61, 32.89],
      [35.57, 32.71],
      [35.56, 32.45],
      [35.54, 32.1],
      [35.54, 31.76],
    ],
  },
  {
    id: 'euphrates',
    name: 'Euphrates (Perat)',
    modernName: 'Euphrates',
    coords: [
      [38.8, 38.7],
      [38.01, 36.82],
      [38.18, 35.95],
      [39.02, 35.94],
      [40.15, 35.34],
      [40.98, 34.45],
      [42.82, 33.63],
      [44.38, 32.54],
      [45.28, 31.32],
      [46.25, 30.98],
      [47.44, 31.01],
      [48.55, 29.95],
    ],
  },
  {
    id: 'tigris',
    name: 'Tigris (Hiddekel)',
    modernName: 'Tigris',
    coords: [
      [40.23, 37.91],
      [42.36, 37.12],
      [43.15, 36.36],
      [43.68, 34.6],
      [44.36, 33.31],
      [45.82, 32.51],
      [47.15, 31.83],
      [47.44, 31.01],
    ],
  },
  {
    id: 'orontes',
    name: 'Orontes River',
    coords: [
      [36.38, 34.4],
      [36.75, 35.13],
      [36.36, 35.9],
      [36.16, 36.2],
      [35.96, 36.04],
    ],
  },
  {
    id: 'jabbok',
    name: 'Jabbok River',
    modernName: 'Zarqa River',
    coords: [
      [36.08, 32.06],
      [35.85, 32.19],
      [35.56, 32.1],
    ],
  },
  {
    id: 'arnon',
    name: 'Arnon River',
    modernName: 'Wadi Mujib',
    coords: [
      [35.95, 31.42],
      [35.75, 31.46],
      [35.57, 31.46],
    ],
  },
];

export const INLAND_WATERS: InlandWaterFeature[] = [
  {
    id: 'sea-of-galilee',
    ancientName: 'Sea of Galilee (Kinneret)',
    modernName: 'Lake Kinneret',
    labelPos: [35.59, 32.81],
    polygon: [
      [35.55, 32.89],
      [35.63, 32.88],
      [35.65, 32.8],
      [35.63, 32.72],
      [35.57, 32.71],
      [35.54, 32.79],
      [35.55, 32.89],
    ],
  },
  {
    id: 'dead-sea',
    ancientName: 'Salt Sea (Yam HaMelach)',
    modernName: 'Dead Sea',
    labelPos: [35.48, 31.5],
    polygon: [
      [35.46, 31.76],
      [35.56, 31.75],
      [35.58, 31.48],
      [35.54, 31.28],
      [35.45, 31.08],
      [35.38, 31.1],
      [35.39, 31.42],
      [35.43, 31.65],
      [35.46, 31.76],
    ],
  },
];

export const ANCIENT_HIGHWAYS: GeoLineFeature[] = [
  {
    id: 'via-maris',
    name: 'Via Maris (Way of the Sea)',
    coords: [
      [31.83, 30.8],
      [32.95, 31.05],
      [34.47, 31.5],
      [34.76, 32.05],
      [35.18, 32.58],
      [35.57, 32.88],
      [35.64, 33.02],
      [36.29, 33.51],
    ],
  },
  {
    id: 'kings-highway',
    name: "King's Highway",
    coords: [
      [35.0, 29.53],
      [35.48, 30.33],
      [35.7, 31.18],
      [35.8, 31.72],
      [35.93, 31.95],
      [36.1, 32.62],
      [36.29, 33.51],
    ],
  },
  {
    id: 'patriarchal-ridge',
    name: 'Patriarchal Ridge Route',
    coords: [
      [34.79, 31.25],
      [35.1, 31.53],
      [35.2, 31.7],
      [35.23, 31.78],
      [35.22, 31.94],
      [35.28, 32.21],
      [35.24, 32.41],
    ],
  },
  {
    id: 'via-egnatia',
    name: 'Via Egnatia',
    coords: [
      [24.41, 40.94],
      [24.28, 41.01],
      [22.94, 40.64],
      [21.4, 40.82],
      [19.45, 41.32],
    ],
  },
];

export const ANCIENT_REGION_LABELS: AncientRegionLabel[] = [
  { id: 'r-med', ancientName: 'THE GREAT SEA', hebrewOrGreek: 'הַיָּם הַגָּדוֹל', lat: 34.4, lon: 27.6, minZoom: 0.6, maxZoom: 6 },
  { id: 'r-egypt', ancientName: 'EGYPT (MITZRAYIM)', hebrewOrGreek: 'מִצְרַיִם', lat: 27.4, lon: 30.2, minZoom: 0.6, maxZoom: 4.5 },
  { id: 'r-sinai', ancientName: 'WILDERNESS OF SINAI', hebrewOrGreek: 'מִדְבַּר סִינַי', lat: 29.0, lon: 33.8, minZoom: 1.2, maxZoom: 7 },
  { id: 'r-canaan', ancientName: 'LAND OF CANAAN', hebrewOrGreek: 'כְּנַעַן', lat: 31.95, lon: 35.1, minZoom: 0.6, maxZoom: 2.8 },
  { id: 'r-judea', ancientName: 'JUDEA', hebrewOrGreek: 'יְהוּדָה', lat: 31.58, lon: 35.15, minZoom: 2.6, maxZoom: 12 },
  { id: 'r-samaria', ancientName: 'SAMARIA', hebrewOrGreek: 'שֹׁמְרוֹן', lat: 32.22, lon: 35.25, minZoom: 2.8, maxZoom: 12 },
  { id: 'r-galilee', ancientName: 'GALILEE', hebrewOrGreek: 'הַגָּלִיל', lat: 32.85, lon: 35.38, minZoom: 2.6, maxZoom: 12 },
  { id: 'r-moab', ancientName: 'MOAB', hebrewOrGreek: 'מוֹאָב', lat: 31.32, lon: 35.82, minZoom: 2.2, maxZoom: 10 },
  { id: 'r-edom', ancientName: 'EDOM', hebrewOrGreek: 'אֱדוֹם', lat: 30.35, lon: 35.55, minZoom: 2.0, maxZoom: 9 },
  { id: 'r-aram', ancientName: 'ARAM (SYRIA)', hebrewOrGreek: 'אֲרָם', lat: 34.9, lon: 38.2, minZoom: 0.8, maxZoom: 5 },
  { id: 'r-assyria', ancientName: 'ASSYRIA', hebrewOrGreek: 'אַשּׁוּר', lat: 36.1, lon: 43.3, minZoom: 0.7, maxZoom: 5 },
  { id: 'r-babylonia', ancientName: 'BABYLONIA (SHINAR)', hebrewOrGreek: 'בָּבֶל', lat: 32.2, lon: 45.2, minZoom: 0.7, maxZoom: 5 },
  { id: 'r-persia', ancientName: 'PERSIA & ELAM', hebrewOrGreek: 'פָּרַס', lat: 32.6, lon: 50.4, minZoom: 0.7, maxZoom: 4.5 },
  { id: 'r-asia-minor', ancientName: 'ASIA MINOR (ANATOLIA)', hebrewOrGreek: 'Ἀσία', lat: 39.0, lon: 32.2, minZoom: 0.6, maxZoom: 4.5 },
  { id: 'r-macedonia', ancientName: 'MACEDONIA', hebrewOrGreek: 'Μακεδονία', lat: 41.2, lon: 22.8, minZoom: 1.0, maxZoom: 5.5 },
  { id: 'r-achaia', ancientName: 'ACHAIA', hebrewOrGreek: 'Ἀχαΐα', lat: 37.9, lon: 22.1, minZoom: 1.1, maxZoom: 6 },
  { id: 'r-italia', ancientName: 'ITALIA', hebrewOrGreek: 'Ἰταλία', lat: 42.3, lon: 13.4, minZoom: 0.6, maxZoom: 4.5 },
  { id: 'r-arabia', ancientName: 'ARABIA', hebrewOrGreek: 'עֲרָב', lat: 26.8, lon: 40.5, minZoom: 0.6, maxZoom: 4 },
];

export const MODERN_CITIES: ModernCityMarker[] = [
  { name: 'Jerusalem', country: 'Israel / Palestine', lat: 31.768, lon: 35.214, minZoom: 1.5 },
  { name: 'Tel Aviv', country: 'Israel', lat: 32.085, lon: 34.782, minZoom: 2.2 },
  { name: 'Amman', country: 'Jordan', lat: 31.954, lon: 35.911, minZoom: 1.8 },
  { name: 'Cairo', country: 'Egypt', lat: 30.044, lon: 31.236, minZoom: 0.9 },
  { name: 'Alexandria', country: 'Egypt', lat: 31.2, lon: 29.918, minZoom: 1.4 },
  { name: 'Beirut', country: 'Lebanon', lat: 33.893, lon: 35.502, minZoom: 1.8 },
  { name: 'Damascus', country: 'Syria', lat: 33.513, lon: 36.276, minZoom: 1.4 },
  { name: 'Baghdad', country: 'Iraq', lat: 33.315, lon: 44.366, minZoom: 0.9 },
  { name: 'Mosul', country: 'Iraq', lat: 36.34, lon: 43.13, minZoom: 1.5 },
  { name: 'Tehran', country: 'Iran', lat: 35.689, lon: 51.389, minZoom: 0.9 },
  { name: 'Istanbul', country: 'Turkey', lat: 41.008, lon: 28.978, minZoom: 0.9 },
  { name: 'Ankara', country: 'Turkey', lat: 39.933, lon: 32.859, minZoom: 1.3 },
  { name: 'Izmir', country: 'Turkey', lat: 38.423, lon: 27.142, minZoom: 1.6 },
  { name: 'Athens', country: 'Greece', lat: 37.984, lon: 23.727, minZoom: 0.9 },
  { name: 'Thessaloniki', country: 'Greece', lat: 40.64, lon: 22.944, minZoom: 1.5 },
  { name: 'Rome', country: 'Italy', lat: 41.903, lon: 12.496, minZoom: 0.8 },
  { name: 'Valletta', country: 'Malta', lat: 35.898, lon: 14.514, minZoom: 1.6 },
  { name: 'Nicosia', country: 'Cyprus', lat: 35.185, lon: 33.382, minZoom: 1.7 },
];

export const SACRED_MOUNTAINS: MountainPeak[] = [
  { name: 'Mountains of Ararat', modernName: 'Ağrı Dağı', elevationM: 5137, lat: 39.702, lon: 44.299, minZoom: 1.3 },
  { name: 'Mt. Sinai (Horeb)', modernName: 'Jebel Musa', elevationM: 2285, lat: 28.539, lon: 33.975, minZoom: 1.8 },
  { name: 'Mt. Nebo', modernName: 'Jabal Neba (Siyagha)', elevationM: 710, lat: 31.768, lon: 35.725, minZoom: 3.1 },
  { name: 'Mt. Tabor', modernName: 'Har Tavor', elevationM: 575, lat: 32.687, lon: 35.39, minZoom: 3.3 },
  { name: 'Mt. Carmel', modernName: 'Har HaKarmel (Rom Carmel)', elevationM: 546, lat: 32.729, lon: 35.046, minZoom: 2.8 },
  { name: 'Mt. Hermon', modernName: 'Jabal al-Shaykh', elevationM: 2814, lat: 33.416, lon: 35.857, minZoom: 2.3 },
];
