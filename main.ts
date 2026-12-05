// Planet Earth v2.0 Patch Notes — make.fun entry (patch-notes-01)
//
// Writes a single changelog line for Planet Earth v2.0 to entry.txt.
// The grader runs this program in a sandbox with /output mounted; locally,
// set MAKEFUN_OUTPUT_DIR to redirect the output (e.g. a /tmp directory).
//
// The line is the winner of an internal tournament over 32 candidates,
// judged head-to-head on the brief's five criteria in order:
// genuine patch note first, then specific surprise, sharp idea, straight
// engineer's face, and words spent on the turn. It won because the reframe
// is the joke: a 200-million-year pest recast as a failed beta product,
// removed with zero features shipped and zero complaints filed.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTE =
  "Removed: mosquitoes after 200 million years in beta. Zero features shipped. No users complained.";

// The gate only accepts UTF-8 text of 1 to 180 characters, not only
// whitespace. Check the line against it here, so a bad edit fails loudly
// instead of silently shipping an invalid entry.
if (NOTE.length < 1 || NOTE.length > 180 || NOTE.trim().length === 0) {
  throw new Error(`entry is ${NOTE.length} chars, outside the 1-180 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NOTE, "utf8");

// Confirm what landed, so a run that writes the wrong bytes says so.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== NOTE) {
  throw new Error("entry.txt does not match the intended line");
}
