import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const rawApiUrl = process.env.API_URL ?? process.env.NG_APP_API_URL ?? '';
const apiUrl = rawApiUrl.trim().replace(/\/+$/, '');
const outputDir = resolve(process.cwd(), 'dist', 'frontend', 'browser');
const outputFile = resolve(outputDir, 'env.js');

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  outputFile,
  `window.__NOOBTODEV_API_URL__ = ${JSON.stringify(apiUrl)};\n`,
  'utf8',
);
