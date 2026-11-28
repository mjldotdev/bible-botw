import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

// Resolve Playwright from mise/global or local install
const require = createRequire(import.meta.url);
let playwright;
try {
  playwright = require('playwright');
} catch {
  const globalPath = '/home/mjldotdev/.local/share/mise/installs/playwright/1.65.1/node_modules/playwright';
  playwright = require(globalPath);
}

const URL = process.env.TEST_URL || 'http://127.0.0.1:5173/';
const OUT_DIR = path.resolve('/home/mjldotdev/.gemini/antigravity-cli/brain/5dc94620-3883-4508-ae1b-7b8b0c492006/scratch/screenshots');
fs.mkdirSync(OUT_DIR, { recursive: true });

const errors = [];
const failedRequests = [];

async function run() {
  const browser = await playwright.chromium.launch({
    headless: true,
    executablePath: fs.existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined,
  });

  try {
    // 1. DESKTOP 1440x900
    const desktopCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await desktopCtx.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`[console.error] ${msg.text()}`);
    });
    page.on('pageerror', (err) => {
      errors.push(`[pageerror] ${err.message}`);
    });
    page.on('response', (res) => {
      if (res.status() >= 400) {
        failedRequests.push(`${res.status()} ${res.url()}`);
      }
    });

    await page.goto(`${URL}?cb=${Date.now()}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT_DIR, '01-desktop-atlas.png') });

    // Enable Modern Map Overlay (~85%) + Launch Jesus' Hero's Path
    await page.getByRole('button', { name: /Modern Map/i }).click();
    await page.getByRole('button', { name: /Jesus/i }).first().click();
    await page.waitForTimeout(900);
    // Pause playback and step to Jerusalem stop (or stop 4)
    const pauseBtn = page.getByRole('button', { name: /Pause/i });
    if (await pauseBtn.isVisible()) await pauseBtn.click();
    await page.getByRole('button', { name: /Next stop/i }).first().click();
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(OUT_DIR, '02-desktop-heros-path-modern-overlay.png') });

    // Inspect Original Text Drawer: click a Hebrew/Greek lexeme chip & solve the Scroll Trial!
    const drawer = page.locator('.scripture-drawer');
    const drawerVisible = await drawer.isVisible();
    if (!drawerVisible) {
      await page.getByRole('button', { name: /Open Original Scroll/i }).click();
      await page.waitForTimeout(300);
    }
    const lexChips = page.locator('.lexeme-chip');
    const lexCount = await lexChips.count();
    if (lexCount > 1) {
      await lexChips.nth(1).click();
      await page.waitForTimeout(200);
    }
    // Check Original-First order: original-script-box appears before esv-box in DOM
    const originalBeforeEsv = await page.evaluate(() => {
      const orig = document.querySelector('.original-script-box');
      const esv = document.querySelector('.esv-box');
      if (!orig || !esv) return false;
      return Boolean(orig.compareDocumentPosition(esv) & Node.DOCUMENT_POSITION_FOLLOWING);
    });
    await page.screenshot({ path: path.join(OUT_DIR, '03-desktop-original-first-drawer.png') });

    // Switch to Paul's Mediterranean Path to inspect full Roman Mediterranean coverage
    await page.locator('select[aria-label="Choose Biblical Hero\'s Path"]').selectOption('paul');
    await page.locator('.timeline-slider').fill('880');
    await page.locator('.timeline-slider').dispatchEvent('input');
    await page.getByRole('button', { name: /Close scroll panel/i }).click();
    await page.getByRole('button', { name: /Reset map view/i }).click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUT_DIR, '04-desktop-paul-mediterranean.png') });

    // Check Books Adventure Log (verify all 66 books render!)
    await page.getByRole('tab', { name: /Books/i }).click();
    await page.waitForTimeout(400);
    const renderedBooksCount = await page.locator('.book-row-btn').count();
    await page.screenshot({ path: path.join(OUT_DIR, '05-desktop-books-66.png') });

    // Check Compendium
    await page.getByRole('tab', { name: /Compendium/i }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT_DIR, '06-desktop-compendium.png') });

    // 2. MOBILE IPHONE 13 PRO MAX (390x844)
    const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    const mPage = await mobileCtx.newPage();
    mPage.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`[mobile console.error] ${msg.text()}`);
    });
    mPage.on('pageerror', (err) => {
      errors.push(`[mobile pageerror] ${err.message}`);
    });
    await mPage.goto(`${URL}?cb=${Date.now()}`, { waitUntil: 'networkidle' });
    await mPage.waitForTimeout(650);
    await mPage.screenshot({ path: path.join(OUT_DIR, '07-mobile-iphone-atlas.png') });

    // Open Hero's Path + Modern Overlay on Mobile
    await mPage.getByRole('button', { name: /Modern Map/i }).click();
    await mPage.getByRole('button', { name: /Abraham/i }).first().click();
    await mPage.waitForTimeout(700);
    await mPage.screenshot({ path: path.join(OUT_DIR, '08-mobile-iphone-drawer.png') });

    const mobileHorizontalOverflow = await mPage.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth + 1;
    });

    console.log(
      JSON.stringify(
        {
          ok: errors.length === 0 && failedRequests.length === 0 && renderedBooksCount === 66 && originalBeforeEsv && !mobileHorizontalOverflow,
          renderedBooksCount,
          originalBeforeEsv,
          mobileHorizontalOverflow,
          consoleErrors: errors,
          failedRequests,
          screenshotsDir: OUT_DIR,
        },
        null,
        2
      )
    );

    if (errors.length > 0 || failedRequests.length > 0 || renderedBooksCount !== 66 || !originalBeforeEsv) {
      process.exitCode = 1;
    }
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
