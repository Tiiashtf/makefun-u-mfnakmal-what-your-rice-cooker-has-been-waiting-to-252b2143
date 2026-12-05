// What Your Rice Cooker Has Been Waiting to Say
// make.fun competition u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143
//
// A rice cooker that has sat on the counter for years finally gets to
// speak. The line below is the whole entry: a patient machine with a
// long memory, counting every pot it steamed and every time its owner
// lifted the lid mid-cycle to check on rice that was never going
// anywhere. The punchline is the last sentence — the machine trusts
// the process; the human never has.

import * as fs from "node:fs";

const LINE =
  "I've steamed your rice 2,147 times. You've lifted my lid 2,146 times. One of us trusts the process.";

// The gate: /output/entry.txt must be UTF-8 text of 1-140 characters,
// a single line, not only white space. Fail loudly here rather than
// shipping an invalid entry.
const length = [...LINE].length;
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (length < 1 || length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-140 characters, got ${length}`);
}

// Write inside /output without ever removing the directory itself:
// the grader may run with a root-owned output directory inside a
// sticky parent, where deleting it fails with EPERM.
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");

// Read the file back and re-check it: a partial or truncated write
// must fail loudly here instead of shipping a broken entry to the
// gate. The read-back must be byte-identical to the line we wrote.
const written = fs.readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt read-back does not match the line");
}
if ([...written].length !== length) {
  throw new Error(`entry.txt read-back length ${[...written].length}, expected ${length}`);
}
