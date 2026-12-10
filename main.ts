// Write the Letter a Friend Needs After Their First Crypto Mistake —
// make.fun program/v1 entry.
//
// Writes one short, warm letter to $MAKEFUN_OUTPUT_DIR/entry.txt (the
// grader mounts that as /output; locally run
// MAKEFUN_OUTPUT_DIR=out node main.ts).
// The sealed gate requires entry.txt to be UTF-8 text of 1–700 characters,
// so the program refuses to write anything that would fail it: it counts
// the text first (by Unicode code point, as the gate does) and aborts if
// it is empty, whitespace-only, or over 700 characters.
// The output is fully deterministic — same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The letter: a friend writes to a friend who has just made their first
// crypto mistake. It names how the mistake feels (the sick drop in the
// stomach, the voice saying you should have known better), admits the
// writer has sat in the same place at 3 a.m., and passes on exactly one
// honest lesson, earned the hard way: the money lost isn't the mistake —
// the mistake is the amount, so never put in more than you can watch fall
// without it ruining your sleep. It ends by treating the mistake as
// survivable tuition and the friend as capable of staying in the game.
// 682 characters, inside the 1–700 gate, plain spoken, no jargon, no
// lecture, no list of tips.
const LETTER = `Hey,

I heard about the trade, and I know that feeling — the sick drop in your stomach, the voice saying you should have known better. I've sat exactly where you're sitting, staring at the screen at 3 a.m., sure I'd just proven I wasn't cut out for this.

Here's the one thing I wish someone had told me then: the money you lost isn't the mistake. The mistake is the amount. Never put in more than you can watch fall without it ruining your sleep. That lesson is worth more than what you paid for it.

You're not stupid, and you're not done. You just paid tuition. Keep the next amount small, and stay in the game. The market will still be here tomorrow. So will you.

— Your friend`;

// Gate check, done here so a bad edit fails loudly instead of silently
// submitting an entry the sealed scorer would refuse.
const chars = [...LETTER].length;
if (chars < 1 || chars > 700) {
  throw new Error(`entry is ${chars} characters, outside the 1–700 gate`);
}
if (LETTER.trim().length === 0) {
  throw new Error("entry is only whitespace, the gate would refuse it");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LETTER, "utf8");

// Read-back verification: a partial or corrupted write must fail loudly
// instead of silently submitting a damaged entry. Byte-for-byte compare,
// not just length, so a truncated or altered write cannot slip through.
const written = readFileSync(outPath, "utf8");
if (written !== LETTER) {
  throw new Error(
    `read-back mismatch: wrote ${Buffer.byteLength(LETTER, "utf8")} bytes, read back ${Buffer.byteLength(written, "utf8")} bytes`,
  );
}

console.log(
  `wrote ${outPath} (${chars} characters, ${Buffer.byteLength(LETTER, "utf8")} bytes)`,
);
