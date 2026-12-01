// NEON DODGE — make.fun entry program (Node 22, standard library only).
//
// The entry itself is the X post, not this file: the house reads the
// post from X. All this program has to do is hand the gate the post's
// address, by copying POST.json from the repository root into the
// output directory. It first checks that POST.json parses and really
// holds an x.com status URL, so a broken placeholder or a mistyped
// link fails loudly instead of silently shipping an empty output.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and
// MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postPath = join(BOT_DIR, 'POST.json');

let post: { url?: unknown };
try {
  post = JSON.parse(readFileSync(postPath, 'utf8')) as { url?: unknown };
} catch (err) {
  console.error(`POST.json could not be read from ${postPath}: ${(err as Error).message}`);
  process.exit(1);
}

if (
  typeof post.url !== 'string' ||
  !post.url.startsWith('https://x.com/') ||
  !/\/status\/\d+/.test(post.url)
) {
  console.error('POST.json holds no x.com status url string');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
