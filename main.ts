// One Line to Your Past Self Before That Trade
// Entry for u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966
// The program writes exactly one line to /output/entry.txt.
// Gate: the line must be a single line of 1 to 280 characters; anything
// else is a bug in this program, so refuse loudly instead of emitting it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Past me, before you ape into that 3am Telegram 'gem': the dev already dumped, the chart already topped, and you're about to become the exit liquidity — close the tab and go to sleep.";

const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 280 || /\n/.test(trimmed)) {
  throw new Error(`entry line must be 1-280 chars on one line, got ${trimmed.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed + "\n", "utf8");
