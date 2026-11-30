// robot-vacuum-bio — make.fun entry for
// "Funniest Robot Vacuum Dating Bio" (u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b).
// Writes a single-line dating bio to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (defaults to /output/entry.txt). Node 22, no dependencies, no network.
//
// Output contract (grader environment): /output is a separately mounted
// volume and the program runs unprivileged, so it must never remove or
// rename the output directory itself — it only creates the directory when
// missing (mkdirSync with recursive: true is a no-op when it already
// exists) and writes the entry file inside it. The entry is validated
// first so a bad line fails fast instead of leaving a stale file behind.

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

function writeEntry(outDir: string, line: string): void {
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, line, "utf8");
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  writeEntry(outDir, ENTRY);
}

main();
