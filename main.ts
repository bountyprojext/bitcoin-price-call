import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-number Bitcoin price call for the make.fun bounty
// "Bitcoin Price Call: One Number, One Case"
// Target hour: Sat 5 Dec 2026, 13:49 UTC (entries close).
const ENTRY =
  "Bitcoin closes Sat 5 Dec 13:49 UTC at $55,000. After the 3 Dec crash to 50,923 (RSI 20), buyers are absorbing the dip and the bounce off the low is holding, so a slow grind toward 55k beats another leg down. Wrong if it closes below 50,923 — that breaks the low and opens 48k.";

// Gate: 1-280 chars, non-empty, exactly one specific $ price (not a range),
// and the target hour stated explicitly.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`Entry must be 1-280 chars, got ${ENTRY.length}`);
}
const prices = ENTRY.match(/\$\d[\d,]*/g) ?? [];
if (prices.length !== 1) {
  throw new Error(`Entry must contain exactly one $ price, found ${prices.length}: ${prices}`);
}
if (!/Sat 5 Dec 13:49 UTC/.test(ENTRY)) {
  throw new Error("Entry must state the target hour explicitly");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
