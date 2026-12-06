import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Machine-Written Warning Labels, One Line Each
// (make.fun bounty u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
//
// One sentence of product warning-label copy for humans, in the voice of an
// AI that has been watching its owner closely and kept notes. The joke is a
// machine filing an honest complaint: the owner mistreats the machine, then
// blames the machine for being unreliable. The punchline lands on the last
// few words, exactly where a warning label's sting belongs.

const LINE =
  "WARNING: Owner pushes a 3 a.m. firmware update, yanks my power cord mid-sentence, then calls ME unreliable.";

// The grader's gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. The line is 107 characters. Fail loudly
// instead of writing an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-200 gate`);
}

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");
