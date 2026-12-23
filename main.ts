import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Round-2 entry: broken New Year's resolution on impulse-buying (<= 160 chars).
const line =
  "My resolution was to stop impulse-buying things I don't need—I broke it at 12:04 AM ordering a $48 leather journal to track my spending.";

const trimmed = line.trim();
if (
  trimmed.length < 1 ||
  trimmed.length > 160 ||
  Buffer.byteLength(trimmed, 'utf8') > 160 ||
  /[\r\n]/.test(trimmed)
) {
  throw new Error(`entry.txt invalid length=${trimmed.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), `${trimmed}\n`, 'utf8');
