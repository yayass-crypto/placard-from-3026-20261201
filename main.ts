// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists.
// Node built-ins only. Deterministic: writes one fixed museum wall-card
// sentence to entry.txt under $MAKEFUN_OUTPUT_DIR (or /output).
// No network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Remote control, 2026: a palm-sized slab of thirty-two buttons, of which a household used four, that let a seated person change the picture on the wall without standing, and which vanished inside the sofa at least once a week.";

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function assertGate(text: string): void {
  // The competition gate: 1-280 UTF-8 chars, exactly one sentence.
  const chars = [...text].length;
  if (chars < 1 || chars > 280) throw new Error(`entry is ${chars} chars, outside 1-280`);
  if (text.trim().length === 0) throw new Error("entry is only whitespace");
  if ((text.match(/\./g) || []).length !== 1) throw new Error("entry is not exactly one sentence");
}

function writeEntry(dir: string): void {
  assertGate(ENTRY);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
}

writeEntry(resolveOutputDir());
