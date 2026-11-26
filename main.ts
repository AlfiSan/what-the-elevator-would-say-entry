// What the Elevator Would Say — make.fun entry
// The program writes a single line, in the elevator's own voice, to
// /output/entry.txt. The gate accepts UTF-8 text of 1-120 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, exactly as the elevator would say it to a tired passenger
// who keeps jabbing the call button: the joke is the turn at the end —
// the machine was listening all along, it is the passenger who was slow.
const LINE =
  "You press the button four times, then sigh at me like I'm the slow one. I heard you the first time.";

const MAX_CHARS = 120;

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (!LINE.trim()) {
    throw new Error("entry must not be only white space");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("entry must not start or end with white space");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote entry.txt (${chars} chars)`);
}

main();
