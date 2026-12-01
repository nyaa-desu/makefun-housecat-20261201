// Sincerely Not Sorry: A Housecat's One-Line Apology — make.fun,
// u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a.
// Plain JavaScript in a .ts file (Node 22 runs it as-is). Stdlib only, no
// network, no clock, deterministic: the same text, byte for byte, every run.
//
// The sentence: a housecat's apology for knocking a full cup of coffee
// onto a keyboard, with no genuine regret anywhere in it. The apology is
// undercut at once — the human left a hot cup in the cat's sunbeam, the
// tail was already there, and the spill was a favour: the keyboard
// needed the caffeine more than the human did.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  "I'm sorry your coffee is on the keyboard, but you left a hot cup in my sunbeam, " +
  'my tail was already there, and frankly the keyboard needed the caffeine more than you did.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');
