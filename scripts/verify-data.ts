import { ALL_BOOKS, ALL_HERO_PATHS, BOOKS_BY_ID, HERO_PATHS_BY_ID } from '../src/data/index';
import { REGIONAL_TOWERS } from '../src/data/geography';

const errors: string[] = [];

if (ALL_BOOKS.length !== 66) {
  errors.push(`Expected 66 canonical books, found ${ALL_BOOKS.length}`);
}

const towerIds = new Set(REGIONAL_TOWERS.map((t) => t.id));
const seenOrders = new Set<number>();
const seenIds = new Set<string>();

let totalLexemes = 0;

for (let i = 0; i < ALL_BOOKS.length; i++) {
  const b = ALL_BOOKS[i];
  const expectedOrder = i + 1;
  if (b.order !== expectedOrder) {
    errors.push(`Book ${b.name} has order ${b.order}, expected ${expectedOrder}`);
  }
  if (seenOrders.has(b.order)) errors.push(`Duplicate order ${b.order}`);
  if (seenIds.has(b.id)) errors.push(`Duplicate book id ${b.id}`);
  seenOrders.add(b.order);
  seenIds.add(b.id);

  if (!towerIds.has(b.towerId)) errors.push(`Book ${b.id} references unknown tower ${b.towerId}`);
  if (b.heroPathId && !HERO_PATHS_BY_ID[b.heroPathId]) {
    errors.push(`Book ${b.id} references unknown heroPathId ${b.heroPathId}`);
  }
  if (b.lat < 20 || b.lat > 47 || b.lon < 4 || b.lon > 60) {
    errors.push(`Book ${b.id} coordinates (${b.lat}, ${b.lon}) outside Biblical World bounds`);
  }
  if (!b.passage.originalText.trim() || !b.passage.transliteration.trim() || !b.passage.esvText.trim()) {
    errors.push(`Book ${b.id} missing originalText, transliteration, or esvText`);
  }
  if (b.passage.lexemes.length < 2) {
    errors.push(`Book ${b.id} has fewer than 2 original-language lexemes`);
  }
  totalLexemes += b.passage.lexemes.length;
  if (b.trial.correctIndex < 0 || b.trial.correctIndex >= b.trial.options.length) {
    errors.push(`Book ${b.id} has invalid trial.correctIndex`);
  }
}

let totalWaypoints = 0;
for (const path of ALL_HERO_PATHS) {
  if (!towerIds.has(path.towerId)) errors.push(`HeroPath ${path.id} has unknown towerId ${path.towerId}`);
  if (path.waypoints.length < 4) errors.push(`HeroPath ${path.id} has fewer than 4 waypoints`);
  for (const wp of path.waypoints) {
    totalWaypoints++;
    if (!BOOKS_BY_ID[wp.bookId]) {
      errors.push(`HeroPath ${path.id} waypoint ${wp.id} references unknown bookId ${wp.bookId}`);
    }
    if (wp.lat < 20 || wp.lat > 47 || wp.lon < 4 || wp.lon > 60) {
      errors.push(`HeroPath ${path.id} waypoint ${wp.id} coordinates (${wp.lat}, ${wp.lon}) out of bounds`);
    }
  }
}

console.log(`Books: ${ALL_BOOKS.length}/66`);
console.log(`Old Testament: ${ALL_BOOKS.filter((b) => b.testament === 'old').length} | New Testament: ${ALL_BOOKS.filter((b) => b.testament === 'new').length}`);
console.log(`Hero's Paths: ${ALL_HERO_PATHS.length} (${totalWaypoints} total chronological stops)`);
console.log(`Regional Towers: ${REGIONAL_TOWERS.length}`);
console.log(`Original-Language Lexemes: ${totalLexemes}`);

if (errors.length > 0) {
  console.error('\nDATA INTEGRITY ERRORS:');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
} else {
  console.log('\nALL 66-BOOK CANONICAL & GEOGRAPHIC INTEGRITY CHECKS PASSED!');
}
