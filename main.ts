// Boost X entry program for make.fun bounty boost-x-daily-20261129-2300 (Node 22, standard library only).
// This program's output is not scored. The entry itself is the list of X posts in POSTS.json at the
// repository root: quote posts by @0xMogul boosting @makefunai. The house reads POSTS.json from the
// repository and reads the posts' reposts, quotes and likes from X.
// All this program does is copy POSTS.json from the repository root to $MAKEFUN_OUTPUT_DIR/POSTS.json
// and exit 0 silently on success. If the copy fails it prints an error and exits 1.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate POSTS.json before copying: it must be valid JSON with a "posts" array,
// otherwise the entry is meaningless and we fail loudly instead of copying garbage.
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
} catch (err) {
  console.error(`POSTS.json in ${BOT_DIR} is not readable valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error('POSTS.json must be a JSON object with a "posts" array.');
  process.exit(1);
}

// Every entry must be an X status URL (query strings stripped by the author
// beforehand), and duplicates are rejected: the house counts each listed post
// once, so a repeated URL would only waste a slot.
const POST_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const posts: unknown[] = (parsed as { posts: unknown[] }).posts;
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== 'string' || !POST_URL.test(post)) {
    console.error(`POSTS.json entry is not an X status URL: ${String(post)}`);
    process.exit(1);
  }
  if (seen.has(post)) {
    console.error(`POSTS.json lists the same post twice: ${post}`);
    process.exit(1);
  }
  seen.add(post);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
