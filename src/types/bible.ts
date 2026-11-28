export type Testament = 'old' | 'new';

export type CanonDivision =
  | 'pentateuch'
  | 'historical'
  | 'wisdom'
  | 'major-prophets'
  | 'minor-prophets'
  | 'gospels'
  | 'acts-paul'
  | 'general-revelation';

export type OriginalLanguage = 'hebrew' | 'aramaic' | 'greek';

export type WaypointKind =
  | 'covenant'
  | 'city'
  | 'mountain'
  | 'sea'
  | 'wilderness'
  | 'temple'
  | 'trial'
  | 'church';

export interface OriginalLexeme {
  /** Original Hebrew (vocalized), Aramaic, or polytonic Koine Greek term */
  original: string;
  /** Readable phonetic transliteration */
  transliteration: string;
  /** Literal / root gloss in English */
  literalGloss: string;
  /** Deeper semantic range & grammar explanation ("no lost in translation") */
  meaning: string;
  /** Optional Strong's / morphological tag e.g. H7225 · Noun (f.s.) */
  grammar?: string;
}

export interface ScripturePassage {
  /** Canonical reference e.g. "Genesis 1:1–2" */
  reference: string;
  language: OriginalLanguage;
  /** Authentic Masoretic Hebrew / Biblical Aramaic / SBLGNT Koine Greek */
  originalText: string;
  /** Full readable transliteration of the passage */
  transliteration: string;
  /** Clickable word/phrase lexicon chips for deep inspection */
  lexemes: OriginalLexeme[];
  /** Explicit explanation of what English translations alone flatten or lose */
  preservedNuance: string;
  /** Historical, ANE / Second-Temple, literary & geographical context */
  historicalContext: string;
  /** Faithful English Standard Version (ESV) quotation */
  esvText: string;
}

export interface ScrollTrial {
  /** Interactive insight question grounded in the original language */
  prompt: string;
  options: string[];
  correctIndex: number;
  /** Shown after answering to reinforce the insight */
  insight: string;
}

export interface BibleBookEntry {
  id: string;
  order: number;
  name: string;
  testament: Testament;
  division: CanonDivision;
  towerId: string;
  /** Original Hebrew/Greek title (e.g. בְּרֵאשִׁית Bereshit, Κατὰ Ἰωάννην) */
  originalTitle: string;
  originalTitleTranslit: string;
  originalTitleMeaning: string;
  language: OriginalLanguage;
  eraLabel: string;
  /** Approximate chronological year (negative = BCE, positive = CE) */
  approxYear: number;
  chapters: number;
  primaryLocation: string;
  modernLocation: string;
  lat: number;
  lon: number;
  waypointKind: WaypointKind;
  summary: string;
  /** Original-first anchor scripture passage */
  passage: ScripturePassage;
  /** Interactive Shrine/Scroll illumination check */
  trial: ScrollTrial;
  /** Optional linked Hero's Path ID */
  heroPathId?: string;
}

export interface HeroWaypoint {
  id: string;
  title: string;
  ancientPlace: string;
  modernPlace: string;
  lat: number;
  lon: number;
  /** Chronological year (negative = BCE, positive = CE) */
  year: number;
  yearLabel: string;
  /** Event tone: normal journey, covenant/miracle (gold), or crisis/trial/death (crimson X like BOTW) */
  eventType: 'journey' | 'covenant' | 'miracle' | 'trial';
  bookId: string;
  scriptureRef: string;
  narrative: string;
  /** Optional intermediate geographic curve points [lon, lat] leading FROM previous waypoint TO this one */
  routeCoords?: [number, number][];
  /** Optional original-first passage for this specific stop */
  passage?: ScripturePassage;
}

export interface HeroPath {
  id: string;
  heroName: string;
  originalName: string;
  originalNameTranslit: string;
  originalNameMeaning: string;
  eraLabel: string;
  color: string;
  division: CanonDivision;
  towerId: string;
  summary: string;
  waypoints: HeroWaypoint[];
}

export interface RegionalTower {
  id: string;
  name: string;
  ancientRegion: string;
  modernRegions: string;
  division: CanonDivision;
  lat: number;
  lon: number;
  /** Radius in degrees for visual tower region coverage */
  radiusDeg: number;
  bookRangeLabel: string;
  description: string;
}

export type StampType = 'covenant' | 'trial' | 'well' | 'temple' | 'scroll' | 'voyage';

export interface UserStamp {
  id: string;
  type: StampType;
  lat: number;
  lon: number;
  note: string;
  createdAt: number;
}

export type ReadingMode = 'original-first' | 'interlinear' | 'esv-clean';

export type SlateTab = 'atlas' | 'books' | 'compendium' | 'journal';

export interface PlayerProgress {
  synchronizedTowers: string[];
  illuminatedBooks: string[];
  discoveredLexemes: string[];
  completedPaths: string[];
  stamps: UserStamp[];
  /** Explorer fog dims unsynchronized tower zones; Study Mode reveals all freely */
  explorerFog: boolean;
  /** Audio chimes enabled */
  soundEnabled: boolean;
  /** Reading mode defaults to Original First -> ESV per user vision */
  readingMode: ReadingMode;
}
