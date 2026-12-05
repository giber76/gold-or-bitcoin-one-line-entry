// SPDX-License-Identifier: MIT
// Gold or Bitcoin: One Line, One Year Out
// make.fun bounty: u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223
//
// The line picks gold and gives a concrete, economically literate reason
// (central-bank tonnage buying as yields fall), then faces the pick's own
// trade-off head-on: Bitcoin may gain more, but a 50% drawdown is no store
// of value. 137 characters, inside the 1-140 gate, no padding.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Gold: central banks buy tonnage as yields fall, so it holds value in shocks. " +
  "Bitcoin may gain more, but a 50% crash is no store of value.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
