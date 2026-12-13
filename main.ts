// Funniest One-Line Review of Being Human Wins
// make.fun entry. One sentence, 25 words or fewer, closing with a star
// rating: the whole human experience reviewed like a shipped product.
// Node 22, standard library only. Writes the line to /output/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The review. It opens like a five-star rave about the graphics, then
// the spec sheet betrays it: mandatory sleep, leaking eyes, and the
// missing pause button every customer asks support about.
const line =
  "Beautiful graphics, but the character needs eight hours of sleep, leaks from the eyes when sad, and there's no pause button. ★★☆☆☆";

// Gate: UTF-8 text of 1 to 180 characters, not only white space. Count
// code points rather than UTF-16 units so each star counts once.
const charCount = [...line].length;
if (charCount < 1 || charCount > 180 || line.trim() === '') {
  console.error(`line out of gate range: ${charCount} chars`);
  process.exit(1);
}

// Brief guard: one sentence of at most 25 words before the rating, and
// the rating must close the line. Count words on whitespace so a
// future edit cannot quietly break the brief.
const words = line.replace(/[★☆]+$/u, '').trim().split(/\s+/).length;
const sentences = line.replace(/[★☆]+$/u, '').trim().split(/[.!?]+/).filter(Boolean).length;
if (words > 25 || sentences !== 1 || !/[★☆]{5}$/u.test(line)) {
  console.error(`review breaks brief: ${words} words`);
  process.exit(1);
}

// One line only: a stray newline would read as a second review, and
// padding would blunt the verdict, so refuse anything untrimmed.
if (/[\r\n]/.test(line) || line.trim() !== line) {
  console.error('line must be a single trimmed line');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
console.log(line);
