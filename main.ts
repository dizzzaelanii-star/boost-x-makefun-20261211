// Boost X entry for make.fun (Node 22, standard library only).
// The entry is the four quote posts listed in POSTS.json, posted from
// @Iyanzaelani10, each quoting a different @makefunai pool post and each
// pool post liked from the same account. This program only copies
// POSTS.json from the repository root to the output directory.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
