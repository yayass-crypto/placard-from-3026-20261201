// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists.
// Node built-ins only. Deterministic: writes one fixed museum wall-card
// sentence to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Remote control, 2026: a palm-sized slab of thirty-two buttons, of which a household used four, that let a seated person change the picture on the wall without standing, and which vanished inside the sofa at least once a week.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
