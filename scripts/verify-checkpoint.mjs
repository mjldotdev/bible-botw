import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [, , checkpointId, title, ...filePaths] = process.argv;

if (!checkpointId || !title || filePaths.length === 0) {
  console.error('Usage: node scripts/verify-checkpoint.mjs <checkpoint-id> "<title>" <file1> [file2 ...]');
  process.exit(1);
}

const MAX_CHARS_PER_FILE = 28000;
const sections = [];

for (const f of filePaths) {
  const abs = path.resolve(f);
  const raw = fs.readFileSync(abs, 'utf8');
  const clipped = raw.length > MAX_CHARS_PER_FILE ? raw.slice(0, MAX_CHARS_PER_FILE) + '\n/* ...truncated... */' : raw;
  sections.push(`=== FILE: ${f} ===\n${clipped}`);
}

const prompt = `You are the strict independent verification auditor (Gemini 4 Carbon High) for "Breath of the Word" — a Legend of Zelda: Breath of the Wild-inspired interactive Biblical storytelling atlas.
Do NOT call any tools or read external files. Everything you need is provided inline below.

CHECKPOINT: ${checkpointId} — ${title}

Audit the provided code/data rigorously on ALL applicable criteria:
1. Original Texts & Meanings First ("no lost in translation"):
   - Are Biblical Hebrew (vocalized consonants/niqqud), Biblical Aramaic, and polytonic Koine Greek texts authentic, spelled cleanly, and accurately transliterated?
   - Are the lexical glosses and "Preserved Nuance" notes linguistically sound?
2. English Standard Version (ESV) Fidelity:
   - Do all quoted ESV excerpts match the ESV wording accurately (no KJV/NIV drift or misquotes)? Flag any discrepancy with the exact correction.
3. Biblical & Modern Geography Accuracy:
   - Are ancient places, modern country/city equivalents, and lat/lon coordinates geographically accurate?
   - Do Hero's Path routes follow historically and geographically plausible paths?
4. Architecture, TypeScript Correctness & Breath of the Wild Gameplay Craft:
   - Check for bugs, edge cases, contrast/accessibility issues, or missing requirements.

Format your final answer strictly as:
STATUS: PASS   (or STATUS: NEEDS_FIXES)
SUMMARY: <2-3 concise sentences>
FINDINGS:
- [SEVERITY: HIGH|MEDIUM|LOW] <file & item>: <concrete issue and exact fix>
(If no issues or only trivial nits, list "- None" or the low-severity notes cleanly.)

${sections.join('\n\n')}`;

console.log(`\n=== Verifying ${checkpointId} (${title}) with Gemini 4 Carbon (High) ===\n`);

const result = spawnSync(
  'agy',
  ['--model', 'gemini-4-carbon-high', '--disable-slash-commands', '--print-timeout', '180s', `-p=${prompt}`],
  { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 }
);

if (result.error) {
  console.error('Failed to invoke agy:', result.error);
  process.exit(1);
}

const output = (result.stdout || '').trim();
const errOutput = (result.stderr || '').trim();

const reportDir = path.resolve('docs/checkpoints');
fs.mkdirSync(reportDir, { recursive: true });
const reportPath = path.join(reportDir, `${checkpointId}.md`);
const fileList = filePaths.map((f) => `- \`${f}\``).join('\n');
const reportContent = `# Verification Report: ${checkpointId} — ${title}

- **Verifier Model:** \`gemini-4-carbon-high\` (Gemini 4 Carbon High)
- **Timestamp:** ${new Date().toISOString()}
- **Audited Files:**
${fileList}

---

${output || '(No stdout captured)'}
${errOutput ? `\n\n### Stderr\n\`\`\`\n${errOutput}\n\`\`\`` : ''}
`;

fs.writeFileSync(reportPath, reportContent, 'utf8');
console.log(output);
console.log(`\nSaved verification report to ${reportPath}`);

if (result.status !== 0) {
  console.error(`agy exited with code ${result.status}`);
  if (errOutput) console.error(errOutput);
  process.exit(result.status || 1);
}
