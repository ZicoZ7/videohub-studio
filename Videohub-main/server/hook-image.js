// Called by the queue as a tracked child process. User text is passed as data to Canvas.
import fs from 'node:fs/promises';
import puppeteer from 'puppeteer-core';
import { drawHook } from '../ui/review/hook-layout.js';

const [settings, output, w, h, ...browsers] = process.argv.slice(2);
const width = Number(w), height = Number(h);
const hook = JSON.parse(await fs.readFile(settings, 'utf8'));
let browser, launchError;
for (const executablePath of browsers) {
  try {
    browser = await puppeteer.launch({ executablePath, headless: true, pipe: true,
      timeout: 15000, protocolTimeout: 15000 });
    break;
  } catch (error) { launchError = error; }
}
if (!browser) throw launchError || new Error('Could not launch a browser for Hook Text.');
try {
  const page = await browser.newPage();
  await page.setContent('<canvas></canvas>');
  const canvas = await page.$('canvas');
  await page.evaluate((node, width, height) => { node.width = width; node.height = height; }, canvas, width, height);
  await page.evaluate(drawHook, canvas, hook);
  const png = await page.evaluate(node => node.toDataURL('image/png').split(',')[1], canvas);
  await fs.writeFile(output, Buffer.from(png, 'base64'), { flag: 'wx' });
} finally {
  await browser.close();
}
