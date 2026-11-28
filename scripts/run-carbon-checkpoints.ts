import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ALL_BOOKS, ALL_HERO_PATHS } from '../src/data/index';
import { REGIONAL_TOWERS, SACRED_MOUNTAINS } from '../src/data/geography';
import type { BibleBookEntry, HeroPath } from '../src/types/bible';

interface MicroSlice {
  sliceId: string;
  division: string;
  label: string;
  promptBody: string;
}

function fmtBook(b: BibleBookEntry): string {
  const lex = b.passage.lexemes.map((l) => `${l.original}=${l.transliteration}`).join(', ');
  return `[${b.order}] ${b.name} (${b.originalTitle}/${b.originalTitleTranslit}="${b.originalTitleMeaning}") @ ${b.primaryLocation} (${b.lat}N,${b.lon}E | ${b.modernLocation}) | ${b.passage.reference}: ${b.passage.originalText} | Key: ${lex} | ESV: "${b.passage.esvText}"`;
}

function fmtPath(p: HeroPath): string {
  const stops = p.waypoints.map((w, i) => `${i + 1}.${w.ancientPlace}(${w.lat}N,${w.lon}E,${w.yearLabel})`).join(' -> ');
  return `PATH ${p.heroName} (${p.originalName}): ${stops}`;
}

/** Keep each book in its own crisp single-book slice so Carbon High never hits a timeout */
function packBooks(books: BibleBookEntry[], maxChars = 900, maxCount = 1): BibleBookEntry[][] {
  const batches: BibleBookEntry[][] = [];
  let cur: BibleBookEntry[] = [];
  let curLen = 0;
  for (const b of books) {
    const len = fmtBook(b).length;
    if (cur.length > 0 && (cur.length >= maxCount || curLen + len > maxChars)) {
      batches.push(cur);
      cur = [];
      curLen = 0;
    }
    cur.push(b);
    curLen += len;
  }
  if (cur.length > 0) batches.push(cur);
  return batches;
}

function buildAllSlices(): MicroSlice[] {
  const slices: MicroSlice[] = [];

  // 0. Cartography
  slices.push({
    sliceId: '00a-towers-east',
    division: 'cartography',
    label: 'Regional Towers (1-4)',
    promptBody: REGIONAL_TOWERS.slice(0, 4)
      .map((t) => `- ${t.name}: ${t.ancientRegion} [${t.modernRegions}] (${t.lat}N,${t.lon}E)`)
      .join('\n'),
  });
  slices.push({
    sliceId: '00b-towers-west-peaks',
    division: 'cartography',
    label: 'Regional Towers (5-8) & Sacred Mountains',
    promptBody:
      REGIONAL_TOWERS.slice(4)
        .map((t) => `- ${t.name}: ${t.ancientRegion} [${t.modernRegions}] (${t.lat}N,${t.lon}E)`)
        .join('\n') +
      '\n' +
      SACRED_MOUNTAINS.map((m) => `- ${m.name} [${m.modernName}] ${m.elevationM}m (${m.lat}N,${m.lon}E)`).join('\n'),
  });

  const divisionGroups: Array<{ id: string; range: [number, number]; pathIds: string[] }> = [
    { id: 'pentateuch', range: [1, 5], pathIds: ['abraham', 'joseph', 'moses'] },
    { id: 'historical', range: [6, 17], pathIds: ['joshua', 'ruth', 'david', 'elijah'] },
    { id: 'wisdom', range: [18, 22], pathIds: [] },
    { id: 'major-prophets', range: [23, 27], pathIds: ['daniel-exile'] },
    { id: 'minor-prophets', range: [28, 39], pathIds: ['jonah'] },
    { id: 'gospels', range: [40, 43], pathIds: ['jesus'] },
    { id: 'acts-paul', range: [44, 57], pathIds: ['peter', 'paul'] },
    { id: 'general-revelation', range: [58, 66], pathIds: ['john-patmos'] },
  ];

  for (const div of divisionGroups) {
    const books = ALL_BOOKS.filter((b) => b.order >= div.range[0] && b.order <= div.range[1]);
    const batches = packBooks(books);
    batches.forEach((batch) => {
      const slug = batch.length === 1 ? batch[0].id : `${batch[0].id}-${batch[batch.length - 1].id}`;
      slices.push({
        sliceId: `${div.id}-book-${slug}`,
        division: div.id,
        label: `Book: ${batch.map((b) => b.name).join(', ')}`,
        promptBody: batch.map(fmtBook).join('\n'),
      });
    });

    for (const pid of div.pathIds) {
      const p = ALL_HERO_PATHS.find((x) => x.id === pid);
      if (!p) continue;
      slices.push({
        sliceId: `${div.id}-path-${p.id}`,
        division: div.id,
        label: `Hero Path: ${p.heroName}`,
        promptBody: fmtPath(p),
      });
    }
  }

  return slices;
}

function compileReports(sliceDir: string, reportDir: string) {
  const byDiv = new Map<string, Array<Record<string, unknown>>>();
  for (const f of fs.readdirSync(sliceDir).filter((x) => x.endsWith('.json')).sort()) {
    const rec = JSON.parse(fs.readFileSync(path.join(sliceDir, f), 'utf8'));
    if (rec.exitCode !== 0 && rec.status === 'ERROR') continue;
    const arr = byDiv.get(rec.division) ?? [];
    arr.push(rec);
    byDiv.set(rec.division, arr);
  }

  for (const [div, recs] of byDiv.entries()) {
    const md = [
      `# Gemini 4 Carbon (High) Checkpoint Report: ${div}`,
      '',
      `- **Verifier Model:** \`gemini-4-carbon-high\` (Gemini 4 Carbon High)`,
      `- **Verified Slices:** ${recs.length}`,
      `- **Updated:** ${new Date().toISOString()}`,
      '',
      ...recs.map(
        (r) =>
          `## ${r.label} (\`${r.sliceId}\`)\n- **Status:** \`${r.status}\` (${r.durationSeconds}s)\n\n${r.output}\n`
      ),
    ].join('\n');
    fs.writeFileSync(path.join(reportDir, `division-${div}.md`), md, 'utf8');
  }

  // Emit live ledger for the in-app Pilgrim Journal tab
  const allRecs = Array.from(byDiv.values()).flat();
  const ledgerRows = Array.from(byDiv.entries()).map(([division, recs]) => {
    const passed = recs.filter((r) => r.status === 'PASS').length;
    const needsFixes = recs.filter((r) => r.status === 'NEEDS_FIXES').length;
    return {
      division,
      totalVerified: recs.length,
      passed,
      needsFixes,
      lastUpdated: recs[recs.length - 1]?.timestamp ?? '',
    };
  });
  const ledgerTs = `// Auto-generated from Gemini 4 Carbon (High) checkpoint audits\nexport interface DivisionAuditStatus {\n  division: string;\n  totalVerified: number;\n  passed: number;\n  needsFixes: number;\n  lastUpdated: string;\n}\n\nexport const CARBON_AUDIT_SUMMARY = {\n  model: 'Gemini 4 Carbon (High)',\n  totalSlicesAudited: ${allRecs.length},\n  totalPassed: ${allRecs.filter((r) => r.status === 'PASS').length},\n  divisions: ${JSON.stringify(ledgerRows, null, 2)} as DivisionAuditStatus[],\n};\n`;
  fs.writeFileSync(path.resolve('src/data/checkpointLedger.ts'), ledgerTs, 'utf8');
}

const args = process.argv.slice(2);
const forceRerun = args.includes('--force');
const targetFilters = args.filter((a) => !a.startsWith('--'));

const allSlices = buildAllSlices();
const selected =
  targetFilters.length > 0
    ? allSlices.filter((s) => targetFilters.includes(s.division) || targetFilters.includes(s.sliceId))
    : allSlices;

const sliceDir = path.resolve('docs/checkpoints/slices');
const reportDir = path.resolve('docs/checkpoints');
fs.mkdirSync(sliceDir, { recursive: true });

for (const slice of selected) {
  const sliceFile = path.join(sliceDir, `${slice.sliceId}.json`);
  if (!forceRerun && fs.existsSync(sliceFile)) {
    const existing = JSON.parse(fs.readFileSync(sliceFile, 'utf8'));
    if (existing.exitCode === 0 && existing.status === 'PASS') {
      console.log(`[SKIP PASS] ${slice.sliceId}`);
      continue;
    }
  }

  const prompt = `No tools. Keep reasoning brief and reply <= 95 words.
Audit (${slice.label}) for Hebrew/Aramaic/Greek spelling, ESV wording accuracy, and geographic/route accuracy.
Format:
STATUS: PASS | NEEDS_FIXES
- <Item>: <PASS or exact fix>

${slice.promptBody}`;

  console.log(`\n>>> [${slice.sliceId}] ${slice.label} (${prompt.length} chars)...`);
  const t0 = Date.now();
  const res = spawnSync(
    'agy',
    ['--model', 'gemini-4-carbon-high', '--disable-slash-commands', '--print-timeout', '300s', `-p=${prompt}`],
    { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 }
  );

  const secs = Number(((Date.now() - t0) / 1000).toFixed(1));
  const out = (res.stdout || '').trim();
  const err = (res.stderr || '').trim();
  const statusMatch = out.match(/STATUS:\s*(PASS|NEEDS_FIXES)/i);
  const status = res.status === 0 ? (statusMatch ? statusMatch[1].toUpperCase() : 'REVIEWED') : 'ERROR';

  const record = {
    sliceId: slice.sliceId,
    division: slice.division,
    label: slice.label,
    model: 'gemini-4-carbon-high',
    timestamp: new Date().toISOString(),
    durationSeconds: secs,
    exitCode: res.status,
    status,
    output: out,
    error: err,
  };
  fs.writeFileSync(sliceFile, JSON.stringify(record, null, 2), 'utf8');
  compileReports(sliceDir, reportDir);

  console.log(`<<< [${slice.sliceId}] ${status} in ${secs}s`);
  console.log(out || err);

  if (err.includes('RESOURCE_EXHAUSTED') || err.includes('code 429')) {
    console.error('\nHit 429 quota limit; exiting with code 42 so progress is preserved.');
    process.exit(42);
  }
}
