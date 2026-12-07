import fs from 'node:fs/promises';
import {existsSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'public', 'assets', 'screenshots');
const localUrl = 'http://127.0.0.1:8765/';
const browserCandidates = [
  process.env.CHROME_PATH,
  path.join(process.env.PROGRAMFILES ?? 'C:/Program Files', 'Google/Chrome/Application/chrome.exe'),
  path.join(process.env['PROGRAMFILES(X86)'] ?? 'C:/Program Files (x86)', 'Google/Chrome/Application/chrome.exe'),
  path.join(process.env.LOCALAPPDATA ?? '', 'Google/Chrome/Application/chrome.exe'),
].filter(Boolean);
const executablePath = browserCandidates.find(existsSync);

await fs.mkdir(output, {recursive: true});
const health = await fetch(localUrl).catch(() => null);
if (!health?.ok) throw new Error('Start the local preview first with `npm run serve` (http://127.0.0.1:8765/).');
const browser = await chromium.launch({headless: true, ...(executablePath ? {executablePath} : {})});
const report = {source: localUrl, captureMode: 'local HTTP server', capturedAt: new Date().toISOString(), browser: browser.version(), captures: [], consoleErrors: [], externalComparison: 'not attempted'};

const waitForPageAssets = async (page) => {
  const status = await page.evaluate(async () => {
    await document.fonts.ready;
    const images = [...document.images];
    // The site uses native lazy loading. Promote every image before capturing so
    // sections below the fold are not saved as empty cards.
    for (const image of images) {
      image.loading = 'eager';
      image.fetchPriority = 'high';
    }
    await Promise.all(images.map((image) => image.decode().catch(() => undefined)));
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return {
      total: images.length,
      loaded: images.filter((image) => image.complete && image.naturalWidth > 0).length,
      failed: images.filter((image) => !image.naturalWidth).map((image) => image.currentSrc || image.src),
    };
  });
  if (status.failed.length) throw new Error(`Local website images did not load (${status.loaded}/${status.total}): ${status.failed.join(', ')}`);
  return status;
};

const visitAllSections = async (page) => {
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
  const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (let y = 0; y <= max; y += Math.max(520, Math.floor(page.viewportSize().height * 0.68))) {
    await page.evaluate((nextY) => {
      document.documentElement.style.scrollBehavior = 'auto';
      document.scrollingElement.scrollTop = nextY;
    }, y);
    // Let intersection observers, reveal effects, and image decoding settle.
    await page.waitForTimeout(320);
  }
  await page.evaluate(() => { document.scrollingElement.scrollTop = 0; });
  await page.waitForTimeout(700);
  const images = await waitForPageAssets(page);
  return {max, images};
};

const desktopContext = await browser.newContext({viewport: {width: 1920, height: 1080}, deviceScaleFactor: 2, reducedMotion: 'reduce'});
const desktop = await desktopContext.newPage();
desktop.on('console', (message) => { if (message.type() === 'error') report.consoleErrors.push(message.text()); });
desktop.on('pageerror', (error) => report.consoleErrors.push(error.message));
await desktop.goto(localUrl, {waitUntil: 'load'});
const desktopImageStatus = await waitForPageAssets(desktop);
await visitAllSections(desktop);
await desktop.waitForTimeout(600);
await desktop.screenshot({path: path.join(output, 'desktop-hero.png'), animations: 'disabled'});
report.captures.push({file: 'desktop-hero.png', viewport: [1920, 1080], deviceScaleFactor: 2});

const sections = [
  ['section-demo.png', '.demo'],
  ['section-modules.png', '.modules'],
  ['section-benefits.png', '.benefits'],
  ['section-resources.png', '.resources'],
  ['section-compare.png', '.compare'],
];
for (const [name, selector] of sections) {
  const locator = desktop.locator(selector).first();
  if (await locator.count()) {
    await locator.scrollIntoViewIfNeeded();
    await desktop.waitForTimeout(600);
    await locator.screenshot({path: path.join(output, name), animations: 'disabled', timeout: 20000});
    report.captures.push({file: name, selector, deviceScaleFactor: 2});
  }
}

const {max: scrollLimit} = await visitAllSections(desktop);
await desktop.screenshot({path: path.join(output, 'desktop-full-page.png'), fullPage: true, animations: 'disabled', timeout: 60000});
report.captures.push({file: 'desktop-full-page.png', viewport: [1920, 1080], deviceScaleFactor: 2, maxScrollY: scrollLimit});

// Exact 4:3 desktop capture for the physical laptop screen plane in the motion scenes.
const laptopContext = await browser.newContext({viewport: {width: 1280, height: 972}, deviceScaleFactor: 2, reducedMotion: 'reduce'});
const laptopPage = await laptopContext.newPage();
await laptopPage.goto(localUrl, {waitUntil: 'load'});
await waitForPageAssets(laptopPage);
await visitAllSections(laptopPage);
await laptopPage.evaluate(() => { document.scrollingElement.scrollTop = 0; });
await laptopPage.waitForTimeout(500);
await laptopPage.screenshot({path: path.join(output, 'desktop-laptop-screen.jpg'), type: 'jpeg', quality: 94, animations: 'disabled'});
report.captures.push({file: 'desktop-laptop-screen.jpg', viewport: [1280, 972], deviceScaleFactor: 2, fit: 'local HTTP website screenshot fitted to laptop display'});

// Revisit the hero without reduced-motion emulation to capture the original CSS settle motion at three moments.
const motionContext = await browser.newContext({viewport: {width: 1920, height: 1080}, deviceScaleFactor: 2});
const motionPage = await motionContext.newPage();
await motionPage.goto(localUrl, {waitUntil: 'load'});
await waitForPageAssets(motionPage);
for (const [name, wait] of [['hero-motion-00.png', 80], ['hero-motion-24.png', 400], ['hero-motion-54.png', 900]]) {
  await motionPage.waitForTimeout(wait);
  await motionPage.screenshot({path: path.join(output, name), animations: 'allow'});
  report.captures.push({file: name, viewport: [1920, 1080], deviceScaleFactor: 2, waitMs: wait});
}

const mobileContext = await browser.newContext({viewport: {width: 390, height: 844}, deviceScaleFactor: 3, isMobile: true, hasTouch: true, reducedMotion: 'reduce'});
const mobile = await mobileContext.newPage();
mobile.on('console', (message) => { if (message.type() === 'error') report.consoleErrors.push(`mobile: ${message.text()}`); });
mobile.on('pageerror', (error) => report.consoleErrors.push(`mobile: ${error.message}`));
await mobile.goto(localUrl, {waitUntil: 'load'});
await waitForPageAssets(mobile);
await visitAllSections(mobile);
await mobile.waitForTimeout(500);
await mobile.screenshot({path: path.join(output, 'mobile-hero.png'), animations: 'disabled'});
report.captures.push({file: 'mobile-hero.png', viewport: [390, 844], deviceScaleFactor: 3});
await mobile.screenshot({path: path.join(output, 'mobile-full-page.png'), fullPage: true, animations: 'disabled', timeout: 60000});
report.captures.push({file: 'mobile-full-page.png', viewport: [390, 844], deviceScaleFactor: 3});

// Save a small responsive capture of the feature area for the second phone screen.
await mobile.evaluate(() => {
  const target = document.querySelector('.resources');
  if (target) document.scrollingElement.scrollTop = target.getBoundingClientRect().top + window.scrollY;
});
await mobile.waitForTimeout(550);
await waitForPageAssets(mobile);
await mobile.screenshot({path: path.join(output, 'mobile-features.png'), animations: 'disabled'});
report.captures.push({file: 'mobile-features.png', viewport: [390, 844], deviceScaleFactor: 3, section: '.resources'});

try {
  const publishedContext = await browser.newContext({viewport: {width: 1920, height: 1080}, deviceScaleFactor: 2, reducedMotion: 'reduce'});
  const published = await publishedContext.newPage();
  await published.goto('https://safra-field.vercel.app/', {waitUntil: 'domcontentloaded', timeout: 15000});
  await published.waitForTimeout(1200);
  await visitAllSections(published);
  await published.screenshot({path: path.join(output, 'published-hero.png'), animations: 'disabled', timeout: 20000});
  report.externalComparison = 'captured';
  report.captures.push({file: 'published-hero.png', url: 'https://safra-field.vercel.app/', viewport: [1920, 1080], deviceScaleFactor: 2});
  await publishedContext.close();
} catch (error) {
  report.externalComparison = `unavailable: ${error.message}`;
}

await fs.writeFile(path.join(root, 'docs', 'capture-report.json'), JSON.stringify({...report, localDesktopImageStatus: desktopImageStatus}, null, 2));
await Promise.all([desktopContext.close(), laptopContext.close(), motionContext.close(), mobileContext.close(), browser.close()]);
console.log(JSON.stringify({captures: report.captures.length, localDesktopImageStatus: desktopImageStatus, externalComparison: report.externalComparison, consoleErrors: report.consoleErrors}, null, 2));
