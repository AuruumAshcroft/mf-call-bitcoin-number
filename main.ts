// Call the Bitcoin number — make.fun entry.
// Writes one Bitcoin price call for 00:00 UTC, 8 December 2026 to /output/entry.txt.
// Live BTC at build time (CoinGecko, 2026-12-06T00:57Z): $43,142, -2.98% in 24h.
// Recent context: $50,923 flush low on 4 Dec, $42,000 leverage wick, $44,412 on 5 Dec.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin: $42,300 at 00:00 UTC, 8 December 2026. " +
  "After sliding from $50,923 to $43,142 in two days with the $42,000 leverage wick still fresh, " +
  "sellers keep pressing the low, so price retests $42,300 before any bounce.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-280`);
}
if (!ENTRY.includes("$") || !ENTRY.includes("00:00 UTC, 8 December 2026")) {
  throw new Error("entry must pair a definite price number with the named moment");
}
// Criterion 1 guard: a number with no reason is a guess. The entry must
// name a causal driver (a connector + a concrete level), not a bare number.
const CAUSAL = ["After", "because", "so price", "as "];
if (!CAUSAL.some((w) => ENTRY.includes(w)) || !ENTRY.includes("$42,000")) {
  throw new Error("entry must pair the number with a causal reason naming a concrete level");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
