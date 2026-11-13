/* global process */
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const defaultPlaywright = 'C:\\Users\\OS\\.cache\\codex-runtimes\\codex-primary-runtime\\dependencies\\node\\node_modules\\playwright\\index.js';
const defaultChromium = 'C:\\Users\\OS\\.cache\\puppeteer\\chrome\\win64-137.0.7151.55\\chrome-win64\\chrome.exe';

export async function launchBrowser() {
  const entry = process.env.QA_PLAYWRIGHT_PATH || (fs.existsSync(defaultPlaywright) ? defaultPlaywright : undefined);
  const mod = await import(entry ? pathToFileURL(entry).href : 'playwright');
  const chromium = mod.chromium || mod.default?.chromium;
  const chromePath = process.env.QA_CHROMIUM_PATH || (fs.existsSync(defaultChromium) ? defaultChromium : undefined);
  return chromium.launch({ headless: true, ...(chromePath ? { executablePath: chromePath } : {}) });
}
export const origin = process.env.QA_ORIGIN || 'http://localhost:3000';
export const output = process.env.QA_OUTPUT || 'outputs/M2-02C-QA';
