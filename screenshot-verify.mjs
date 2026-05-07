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

const browser = await puppeteer.launch({ headless:'new', args:['--no-sandbox','--disable-setuid-sandbox'] });

async function snap(label, fn) {
  const page = await browser.newPage();
  await page.setViewport({ width:1440, height:900, deviceScaleFactor:2 });
  await page.goto('http://localhost:3000', { waitUntil:'networkidle0', timeout:30000 });
  await fn(page);
  await new Promise(r => setTimeout(r, 1200));
  const out = path.join(dir, `screenshot-${n}-${label}.png`);
  await page.screenshot({ path:out, fullPage:true });
  console.log(`Saved: ${out}`);
  n++;
  await page.close();
}

// 1. Language screen (verify large logo)
await snap('lang-screen', async () => {});

// 2. Farsi survey Q1 gender (verify only 2 options)
await snap('fa-survey-gender', async page => {
  await page.evaluate(() => { selectLanguage('fa'); navigate('survey'); });
});

// 3. Farsi products page (verify real images + translations)
await snap('fa-products', async page => {
  await page.evaluate(() => {
    selectLanguage('fa');
    state.survey = { gender:'female', age:'25-34', skinType:'oily', concerns:['acne','darkspots'], sensitivity:'moderate', oiliness:'moderate', dryness:'none', routine:'basic' };
    computeScores(); buildRecommendations(); navigate('products');
  });
});

// 4. Farsi routine page (verify bilingual names + RTL)
await snap('fa-routine', async page => {
  await page.evaluate(() => {
    selectLanguage('fa');
    state.survey = { gender:'female', age:'25-34', skinType:'oily', concerns:['acne','darkspots'], sensitivity:'moderate', oiliness:'moderate', dryness:'none', routine:'basic' };
    computeScores(); buildRecommendations(); navigate('routine');
  });
});

// 5. Hero (verify Self-X heading)
await snap('en-hero', async page => {
  await page.evaluate(() => { selectLanguage('en'); navigate('landing'); });
});

await browser.close();
console.log('Done.');
