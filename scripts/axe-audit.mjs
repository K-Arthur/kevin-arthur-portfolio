import { chromium } from 'playwright-core';
import AxeBuilder from '@axe-core/playwright';
import fs from 'fs';

const base = process.argv[2] || 'http://localhost:3000';
const out = process.argv[3] || '/tmp/axe-before.json';

const routes = [
  '/',
  '/about',
  '/contact',
  '/case-studies',
  '/lab',
  '/case-studies/varve',
  '/case-studies/hutch',
  '/case-studies/scent-cousin',
  '/case-studies/moremi-ai-multimodal-medical-platform',
  '/case-studies/opencode-harness',
  '/case-studies/moremi-collaborate',
  '/case-studies/minohealth-ai-blog',
  '/this-route-does-not-exist',
];

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-gpu'],
});

const results = [];

for (const theme of ['dark', 'light']) {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 390 ? 844 : 900 },
      colorScheme: theme,
    });
    const page = await context.newPage();
    await page.addInitScript((t) => localStorage.setItem('theme', t), theme);
    for (const route of routes) {
      await page.goto(base + route, { waitUntil: 'networkidle', timeout: 90000 });
      await page.waitForTimeout(1200);
      // Scroll so lazy case-study demos mount before the scan.
      await page.evaluate(async () => {
        const step = Math.max(400, window.innerHeight);
        for (let y = 0; y < document.body.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 80));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(800);
      const axe = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      results.push({
        route,
        theme,
        width,
        violations: axe.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          nodes: v.nodes.length,
          targets: v.nodes.slice(0, 4).map((n) => n.target.join(' ')),
        })),
      });
      console.log(theme, width, route, axe.violations.length);
    }
    await context.close();
  }
}

await browser.close();
fs.writeFileSync(out, JSON.stringify(results, null, 2));
const total = results.reduce((n, r) => n + r.violations.length, 0);
console.log('wrote', out, 'violation groups', total);
