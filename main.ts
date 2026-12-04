import * as fs from "node:fs";
import * as path from "node:path";

// Bitcoin price call — one number, one case.
// Bounty: "Bitcoin Price Call: One Number, One Case" (make.fun).
// The call is for the hourly close on Sat 5 Dec 2026, 13:49 UTC.
const call =
  "Bitcoin closes Sat 5 Dec 13:49 UTC at $55,000. " +
  "After the 3 Dec crash to 50,923 (RSI 20), buyers are absorbing " +
  "the dip and the bounce off the low is holding, so a slow grind " +
  "toward 55k beats another leg down. Wrong if it closes below " +
  "50,923 — that breaks the low and opens 48k.";

// The bounty gates: a single short line, one explicit dollar price,
// and the target hour spelled out in the text itself.
if (call.length < 1 || call.length > 280) {
  throw new Error(`Call must be 1-280 characters, got ${call.length}`);
}
const dollarPrices = call.match(/\$\d[\d,]*/g) ?? [];
if (dollarPrices.length !== 1) {
  throw new Error(`Expected exactly one dollar price, found ${dollarPrices.length}`);
}
if (!call.includes("Sat 5 Dec 13:49 UTC")) {
  throw new Error("Call must name the target hour");
}

const outputDir = "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), call, "utf8");
console.log(`Entry written to /output/entry.txt — ${call.length} characters`);
