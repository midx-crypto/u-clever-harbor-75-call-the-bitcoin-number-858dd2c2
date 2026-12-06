// Call the Bitcoin number — deterministic price-call writer.
//
// Writes one fixed Bitcoin price call, with one sentence of reasoning,
// to entry.txt inside the output directory (default /output).
// No network, no clock, no randomness: every run produces the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call, researched live on 6 Dec 2026 (~05:22 UTC):
// BTC ~$44,070 on Binance BTC/USDT, recovering from the 40,832
// capitulation wick of Dec 5. Target moment: 00:00 UTC, 8 Dec 2026.
const callText =
  "Bitcoin stands at $44,800 at 00:00 UTC on 8 December: " +
  "the 40,832 capitulation wick flushed 7B in liquidations, " +
  "buyers reclaimed 44,000 intraday and the bounce grinds toward " +
  "the 45,500 December 4 close while thin weekend volume and the " +
  "NSA quantum overhang cap it below that level.";

// Output folder: /output by default; a local test run may point it
// elsewhere with MAKEFUN_OUTPUT_DIR. The gate reads /output/entry.txt.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, callText, "utf8");
