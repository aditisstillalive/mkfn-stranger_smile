// mkfn-stranger_smile: writes one sentence meant to make a complete stranger smile.
// Gate: /output/entry.txt, UTF-8, 1..280 characters, one sentence, no links, no wallets.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 280;

// Shortlist, ranked by the judge's order: smile for any stranger, warmth, wit, originality.
// Pass 2: the pick credits the reader with a real kindness (warmth) and lands a twist on the
// legend growing in the retelling (wit), with one concrete number; every reader has held a door.
const CANDIDATES: string[] = [
  "Somewhere, a stranger still tells the story of the time you held the door, and the door gets ten pounds heavier with every telling.",
  "You have exactly the face lost tourists choose to ask for directions, which means strangers have been quietly voting you kind for years.",
  "You've almost certainly been someone's favorite stranger at least once, and you'll never know which Tuesday it was.",
  "Somewhere a dog just heard a car door and lost its whole mind with joy, and it might be about you.",
  "Statistically, someone on your street thinks you have great taste in socks and has never found the courage to say so.",
];

const PICK = 0;

function check(text: string): string {
  const t = text.trim();
  if (t.length < 1 || [...t].length > LIMIT) throw new Error(`length ${[...t].length} out of 1..${LIMIT}`);
  if (/https?:|www\.|[1-9A-HJ-NP-Za-km-z]{32,44}/.test(t)) throw new Error("link or wallet-like token");
  return t;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entry = check(CANDIDATES[PICK]);
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`${[...entry].length} chars: ${entry}`);
