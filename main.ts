import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Review, Written by the Cat.
// The entry is one short one-star review (~20 words, max 130 chars)
// in a house cat's voice about its owner's work-from-home setup:
// a clear feline grievance plus a punchline. The program writes
// exactly that line to $MAKEFUN_OUTPUT_DIR/entry.txt and nothing else.
//
// Blind-ranked 8 candidates against the judge brief (feline grievance,
// laugh, cat voice, concrete home-office detail, tight close): this one
// won — bed-for-monitor plus typing-through-naps is a lived-in
// grievance and "hairball in his inbox" is the sharpest punchline.
// Measured: 122 chars, 24 words. Original line, written for this
// bounty; deliberately different from Roy's earlier cat review
// ("One star: food late, doors shut, laptop-bed confiscated...").
const LINE =
  "One star. He moved my bed for a monitor, types through my naps, and calls it productivity. I left a hairball in his inbox.";

// The sealed gate accepts 1-130 characters only; fail loudly here
// instead of ever shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 130) {
  throw new Error(`entry line must be 1-130 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
