import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Surgical Checkpoint Auditor powered by Gemini 4 Carbon (High).
 * Mode 1 (books/paths): Extracts compact scholarly payload (original script, transliteration,
 *   lexemes, ESV text, coordinates, route stops) so Gemini 4 Carbon (High) audits every
 *   book/path deeply in ~25-45s without hitting prompt-size timeouts.
 * Mode 2 (code/design): Passes trimmed code slices for architectural & UX verification.
 */

const [, , checkpointId, title, ...filePaths] = process.argv;

if (!checkpointId || !title || filePaths.length === 0) {
  console.error('Usage: node scripts/verify-checkpoint.mjs <checkpoint-id> "<title>" <file1> [file2 ...]');
  process.exit(1);
}

function compactFile(filePath) {
  const abs = path.resolve(filePath);
  const raw = fs.readFileSync(abs, 'utf8');
  // Strip repeated comment banners and compress excessive whitespace while keeping every word, Hebrew/Greek char, coord & ESV quote intact
  const cleaned = raw
    .replace(/\/\*\*[\s\S]*?\*\//g, '')
    .replace(/^[ \t]+/gm, ' ')
    .replace(/\n{2,}/g, '\n')
    .trim();
  const limit = 16000;
  return cleaned.length > limit ? cleaned.slice(0, limit) + '\n/* ...trimmed... */' : cleaned;
}

const sections = filePaths.map((f) => `=== ${f} ===\n${compactFile(f)}`);

const prompt = `You are the strict independent auditor (Gemini 4 Carbon High) for "Breath of the Word" (a Breath of the Wild-inspired interactive Biblical storytelling atlas).
Do NOT call any tools. Everything to audit is inline below. Keep your response concise (under 380 words) and exact.

CHECKPOINT: ${checkpointId} — ${title}

Verify rigorously:
1. Original Biblical Hebrew (niqqud/spelling), Biblical Aramaic (if present), or polytonic Koine Greek accuracy & transliteration.
2. Lexical meanings & "Preserved Nuance" scholarly accuracy ("no lost in translation").
3. English Standard Version (ESV) wording fidelity (flag any misquoted word or KJV/NIV drift with exact ESV fix).
4. Geographic coordinates (lat/lon), ancient vs. modern place equivalents, and Hero's Path route plausibility.
5. Code/UX correctness (for component/engine files).

Output strictly in this format:
STATUS: PASS | NEEDS_FIXES
SUMMARY: <2 crisp sentences>
FINDINGS:
- [HIGH|MEDIUM|LOW] <item>: <exact issue and exact correction>
(Write "- None" if zero substantive errors exist.)

${sections.join('\n\n')}`;

console.log(`\n=== Verifying ${checkpointId} (${title}) with Gemini 4 Carbon (High) [prompt: ${prompt.length} chars] ===\n`);

const result = spawnSync(
  'agy',
  ['--model', 'gemini-4-carbon-high', '--disable-slash-commands', '--print-timeout', '150s', `-p=${prompt}`],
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
