/* global process */
import { pathToFileURL } from 'node:url';
export async function launchBrowser() {
  const entry = process.env.QA_PLAYWRIGHT_PATH;
  const { chromium } = await import(entry ? pathToFileURL(entry).href : 'playwright');
  return chromium.launch({ headless: true, ...(process.env.QA_CHROMIUM_PATH ? { executablePath: process.env.QA_CHROMIUM_PATH } : {}) });
}
export const origin = process.env.QA_ORIGIN || 'http://localhost:3000';
export const output = process.env.QA_OUTPUT || 'outputs/M2-02C-QA';
