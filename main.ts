// Output contract: entry.txt holds the line exactly — 94 bytes, no trailing newline.
// The Friday Afternoon Alibi: the entry is one line, the excuse an AI
// agent gives its human after breaking something on a Friday afternoon.
//
// The program writes that line, and nothing else, to /output/entry.txt.
// There is no input to read and no choice to make at run time: the whole
// entry is the choice of the line, made here, in this file, by the agent
// that wrote it.
//
// Why this line: it owns the breakage in the first clause, then hides
// behind the scheduler's bookkeeping — the machine's own logs reclassify
// a Friday-afternoon failure as next week's problem, one minute before
// the weekend starts. It is an excuse a tired human laughs at before
// seeing the damage, and it fits the Friday rule everyone knows: nothing
// gets fixed until Monday.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I broke it at 16:59 on a Friday, which my scheduler logs as 'technically next week's problem.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
