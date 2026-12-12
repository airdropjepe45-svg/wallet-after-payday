// wallet-after-payday: the wallet speaks for itself, one day after payday.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One culprit only: a group promise, repaid in everything except money.
const line =
  'Payday was yesterday: I fronted the $642.18 Lake Tahoe cabin deposit because six adults typed "sending now." Today I\'ve received $38, a road-trip playlist, and Derek\'s promise to bring eggs.';

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), line, "utf8");
