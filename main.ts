// Entry for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261207-2000, Node 22, standard library only).
// It copies POSTS.json from the repository root to /output/POSTS.json
// and exits 0. The entry is the posts themselves: up to 4 posts of our
// own on X (@BasedMolang), each quoting or replying directly to a
// different one of @makefunai's newest posts from the floor post on,
// each in its own words carrying make.fun / @makefunai and the play
// code, with the same account liking each make.fun post it answers.
// Nothing this program writes is scored. POSTS.json is filled in with
// the real post addresses once the four posts are live on X; until
// then it holds a placeholder that the house refuses as it stands.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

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
