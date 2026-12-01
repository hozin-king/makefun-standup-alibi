// The Standup Alibi — make.fun entry.
// Writes one sentence, an excuse for missing the morning standup, to
// /output/entry.txt. No network, no environment secrets, no input:
// the sentence is baked in.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I missed standup because my smart speaker took the calendar invite literally, stood me up at six, and I've spent the morning arguing with an appliance that refuses to apologize.";

// The gate requires 1-180 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`sentence is ${LINE.length} chars, outside the 1-180 gate`);
}
// The entry must be exactly one sentence: a single full stop, at the end.
// (No dotted abbreviations like "a.m." — they would read as extra stops.)
if (!LINE.endsWith(".") || LINE.indexOf(".") !== LINE.length - 1) {
  throw new Error("entry must be one sentence with a single terminal full stop");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
