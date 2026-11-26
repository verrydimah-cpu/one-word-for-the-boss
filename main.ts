// One Word for the Boss entry for make.fun.
// Writes exactly one word describing the boss to entry.txt inside the
// output directory. The output directory comes from the
// MAKEFUN_OUTPUT_DIR environment variable, falling back to /output,
// exactly where the grader looks.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word: Delegatornado — sharper than a plain "Tasknado" because
// it names the actual habit. This boss touches down like a tornado,
// delegates everything in a spinning burst, and is gone again,
// leaving everyone else standing in the debris, holding the tasks.
// One word, no spaces, no caption: it lands entirely on its own.
const WORD = "Delegatornado";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
}

main();
