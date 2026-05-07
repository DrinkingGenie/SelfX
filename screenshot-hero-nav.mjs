import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 30000 });

// English hero
await page.evaluate(() => selectLanguage('en'));
await new Promise(r => setTimeout(r, 900));
await page.screenshot({ path: '/Users/amiraliakhavi/Selfex/temporary screenshots/screenshot-24-en-hero-landing.png', fullPage: true });
console.log('Saved en-hero');

// Arabic hero
await page.evaluate(() => selectLanguage('ar'));
await new Promise(r => setTimeout(r, 700));
await page.screenshot({ path: '/Users/amiraliakhavi/Selfex/temporary screenshots/screenshot-25-ar-hero-landing.png', fullPage: true });
console.log('Saved ar-hero');

await browser.close();
