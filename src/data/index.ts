import type { BibleBookEntry, CanonDivision, HeroPath } from '../types/bible';
import { PENTATEUCH_BOOKS } from './books/pentateuch';
import { HISTORICAL_BOOKS } from './books/historical';
import { WISDOM_BOOKS } from './books/wisdom';
import { MAJOR_PROPHETS_BOOKS } from './books/majorProphets';
import { MINOR_PROPHETS_A_BOOKS } from './books/minorProphetsA';
import { MINOR_PROPHETS_B_BOOKS } from './books/minorProphetsB';
import { GOSPELS_BOOKS } from './books/gospels';
import { ACTS_AND_PAUL_A_BOOKS } from './books/actsAndPaulA';
import { ACTS_AND_PAUL_B_BOOKS } from './books/actsAndPaulB';
import { GENERAL_EPISTLES_A_BOOKS } from './books/generalAndRevelationA';
import { GENERAL_EPISTLES_B_BOOKS } from './books/generalAndRevelationB';
import { PENTATEUCH_PATHS } from './paths/pentateuchPaths';
import { HISTORICAL_PATHS } from './paths/historicalPaths';
import { PROPHETS_PATHS } from './paths/prophetsPaths';
import { JESUS_PATH } from './paths/jesusPath';
import { ACTS_AND_REVELATION_PATHS } from './paths/actsAndRevelationPaths';

export const DIVISION_META: Record<CanonDivision, { label: string; range: string; testament: 'old' | 'new' }> = {
  pentateuch: { label: 'Pentateuch (Torah)', range: 'Genesis – Deuteronomy', testament: 'old' },
  historical: { label: 'Historical Books', range: 'Joshua – Esther', testament: 'old' },
  wisdom: { label: 'Wisdom & Poetry', range: 'Job – Song of Solomon', testament: 'old' },
  'major-prophets': { label: 'Major Prophets', range: 'Isaiah – Daniel', testament: 'old' },
  'minor-prophets': { label: 'Minor Prophets (The Twelve)', range: 'Hosea – Malachi', testament: 'old' },
  gospels: { label: 'The Four Gospels', range: 'Matthew – John', testament: 'new' },
  'acts-paul': { label: 'Acts & Epistles of Paul', range: 'Acts – Philemon', testament: 'new' },
  'general-revelation': { label: 'General Epistles & Revelation', range: 'Hebrews – Revelation', testament: 'new' },
};

export const ALL_BOOKS: BibleBookEntry[] = [
  ...PENTATEUCH_BOOKS,
  ...HISTORICAL_BOOKS,
  ...WISDOM_BOOKS,
  ...MAJOR_PROPHETS_BOOKS,
  ...MINOR_PROPHETS_A_BOOKS,
  ...MINOR_PROPHETS_B_BOOKS,
  ...GOSPELS_BOOKS,
  ...ACTS_AND_PAUL_A_BOOKS,
  ...ACTS_AND_PAUL_B_BOOKS,
  ...GENERAL_EPISTLES_A_BOOKS,
  ...GENERAL_EPISTLES_B_BOOKS,
].sort((a, b) => a.order - b.order);

export const ALL_HERO_PATHS: HeroPath[] = [
  ...PENTATEUCH_PATHS,
  ...HISTORICAL_PATHS,
  ...PROPHETS_PATHS,
  JESUS_PATH,
  ...ACTS_AND_REVELATION_PATHS,
];

export const BOOKS_BY_ID: Record<string, BibleBookEntry> = Object.fromEntries(
  ALL_BOOKS.map((b) => [b.id, b])
);

export const HERO_PATHS_BY_ID: Record<string, HeroPath> = Object.fromEntries(
  ALL_HERO_PATHS.map((p) => [p.id, p])
);
