// robot-vacuum-bio — make.fun entry for
// "Funniest Robot Vacuum Dating Bio" (u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b).
// Writes a single-line dating bio to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (defaults to /output/entry.txt). Node 22, no dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Professional wall-bumper, cable-eater, sock thief. I map your whole house on the first date, get stuck under the couch, and always come home to my dock.";

const MAX_CHARS = 160;

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
      throw new Error("entry line must not contain control characters");
    }
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, ENTRY, "utf8");
}

main();
