// Release Notes From Real Life — one brutally honest changelog line.
//
// The craft: a changelog pretends software ships fixes; real life ships the
// same bugs every day. So pick one everyday habit, announce the fix nobody
// shipped, then confess the known issue in the same breath. The wit comes
// from specificity — a chair that quietly became a wardrobe, a gym plan
// still stuck on v0.0.1 — not from generic jokes. One line, no hedging,
// no second paragraph, and no patch notes promising a future sprint.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Fixed: the 3 a.m. wake-up. Known issue: the chair is now a wardrobe and the gym membership is still on v0.0.1.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
