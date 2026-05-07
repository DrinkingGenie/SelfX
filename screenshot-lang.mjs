import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(__dirname, 'temporary screenshots');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const existing = fs.readdirSync(dir).map(f => {
  const m = f.match(/^screenshot-(\d+)/); return m ? parseInt(m[1]) : 0;
});
let n = (existing.length ? Math.max(...existing) : 0) + 1;

const browser = await puppeteer.launch({
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

async function snap(label, setupFn) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 30000 });
  await setupFn(page);
  await new Promise(r => setTimeout(r, 1200));
  const outPath = path.join(dir, `screenshot-${n}-${label}.png`);
  await page.screenshot({ path: outPath, fullPage: true });
  console.log(`Saved: ${outPath}`);
  n++;
  await page.close();
}

// 1. Language selection page
await snap('lang-selection', async (page) => {
  // already on lang screen
});

// 2. Farsi products page
await snap('fa-products', async (page) => {
  await page.evaluate(() => {
    selectLanguage('fa');
    // simulate survey completion with defaults
    state.survey = { gender:'female', age:'25-34', skinType:'oily', concerns:['acne','darkspots'], sensitivity:'moderate', oiliness:'moderate', dryness:'none', routine:'basic' };
    computeScores();
    buildRecommendations();
    navigate('products');
  });
});

// 3. English products page
await snap('en-products', async (page) => {
  await page.evaluate(() => {
    selectLanguage('en');
    state.survey = { gender:'female', age:'25-34', skinType:'oily', concerns:['acne','darkspots'], sensitivity:'moderate', oiliness:'moderate', dryness:'none', routine:'basic' };
    computeScores();
    buildRecommendations();
    navigate('products');
  });
});

// 4. Farsi routine page
await snap('fa-routine', async (page) => {
  await page.evaluate(() => {
    selectLanguage('fa');
    state.survey = { gender:'female', age:'25-34', skinType:'oily', concerns:['acne','darkspots'], sensitivity:'moderate', oiliness:'moderate', dryness:'none', routine:'basic' };
    computeScores();
    buildRecommendations();
    navigate('routine');
  });
});

await browser.close();
console.log('Done.');
