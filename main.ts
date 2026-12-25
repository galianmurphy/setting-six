// The toaster explains itself, in its own first-person voice.
// One line, at most 160 characters, written to /output/entry.txt.
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const confession =
  'You set me to 6, ignored my crumb tray for a year, then acted ' +
  'shocked when I finally committed to the bit, crust and all.';

const length = [...confession].length;
if (length > 160) throw new Error(`excuse too long: ${length}`);
if (confession.includes('\n')) throw new Error('excuse must be one line');

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), confession + '\n', 'utf8');
console.log(`wrote ${length}/160 chars`);
