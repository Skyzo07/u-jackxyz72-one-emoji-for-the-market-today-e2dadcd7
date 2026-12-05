import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Emoji for the Market Today — Sat 6 Dec 2026.
// Live market at build time (CoinGecko, 02:47 WIB): BTC $42,935 (-12.5% / 24h,
// down from ~$54,860, day low ~$42,000), SOL $55.73 (-10.9%), ETH $1,305.80
// (-15.7%). Day two of a hard crash, still falling, no bounce, no bottom yet.
// The market did not dip. It died. One glyph says it:
// 🪦 U+1FAA6 HEADSTONE
const EMOJI = "\u{1FAA6}";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, EMOJI, "utf8");

// Self-check: the file must hold exactly one emoji and nothing else —
// no trailing newline, no spaces, no words. Fail loudly rather than
// submit a file the gate would refuse.
import { readFileSync } from "node:fs";
if (readFileSync(outPath, "utf8") !== EMOJI) {
  throw new Error("entry.txt is not exactly one emoji");
}
