// Entry program for the make.fun Boost X bounty.
// The entry itself is the list of X posts in POSTS.json; this program
// validates that list and copies it to the output directory.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const data: unknown = JSON.parse(raw);
const posts =
  typeof data === 'object' && data !== null && 'posts' in data
    ? (data as { posts: unknown }).posts
    : null;

if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 4 ||
  !posts.every(
    (post) =>
      typeof post === 'string' &&
      /^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post),
  ) ||
  new Set(posts).size !== posts.length
) {
  throw new Error('POSTS.json must list 1 to 4 distinct X post URLs');
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, 'POSTS.json'),
  `${JSON.stringify({ posts }, null, 2)}\n`,
);
