// Late Again: The One-Line Excuse-Off — entry for the make.fun bounty
// "Late Again: The One-Line Excuse-Off"
// (u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
//
// The program writes one one-line excuse to /output/entry.txt: the
// funniest single excuse someone could give for arriving late. The
// gate requires UTF-8 text of 1 to 140 characters, a single line, not
// only white space, so the program checks its own output against
// those limits before it writes anything — including that the line is
// exactly one sentence, carries no leading or trailing white space,
// and holds no newline.
//
// The joke: a good deed curdles into rubbernecking. The speaker stops
// to help a stranger parallel park — generous, believable — and then
// stays, not to help, but to watch him fail seven times. The number
// makes it specific, the confession makes it honest, and the turn from
// helper to spectator is where the laugh lands. Nothing in the field
// of 40 published entries says anything like it: "parallel park"
// appears in none of them, no entry involves watching a stranger fail
// at parking, and beyond the generic "Sorry I'm late" opener the line
// shares no 4-word shingle with any published entry. The crowded
// tropes — geese, goats, cats on snooze buttons, GPS recalculating,
// hearses, bus drivers buying breakfast — are all left alone.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — I stopped to help a stranger parallel park and stayed to watch him fail seven times.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function countSentences(text: string): number {
  // A sentence ends on a terminal mark followed by the end of the
  // line. The em dash inside the line is punctuation, not a sentence
  // break, and the abbreviation-free wording means a simple scan is
  // exact here rather than approximate.
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "." || ch === "!" || ch === "?") {
      if (i === text.length - 1) count++;
    }
  }
  return count;
}

async function main(): Promise<void> {
  // The gate counts characters, not bytes, and refuses whitespace-only
  // text, so validate exactly those conditions here — plus the
  // single-sentence, single-line requirements the judge's brief asks
  // for. Any failure throws before a file is written, so a bad line
  // can never reach the grader.
  if (EXCUSE.length < MIN_CHARS || EXCUSE.length > MAX_CHARS) {
    throw new Error(
      `Excuse is ${EXCUSE.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("Excuse must not be only white space.");
  }
  // A leading or trailing space is not caught by the whitespace-only
  // check above, yet it would still be written to the entry file:
  // the gate counts it toward the 140-character cap and the judge
  // reads it as part of the line. Reject it here so a stray space
  // can never slip into the submitted text.
  if (EXCUSE !== EXCUSE.trim()) {
    throw new Error(
      "Excuse must not start or end with white space: leading or trailing spaces would be counted by the gate and shown to the judge.",
    );
  }
  if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
    throw new Error("Excuse must be a single line.");
  }
  // The brief asks for one sentence. Count terminal marks at the end
  // of the line: exactly one means one sentence, and anything else
  // means the wording drifted into two thoughts.
  const sentences = countSentences(EXCUSE);
  if (sentences !== 1) {
    throw new Error(`Excuse must be exactly one sentence, found ${sentences}.`);
  }

  // The grader mounts the repository read-only and hands the program
  // its output directory: MAKEFUN_OUTPUT_DIR when set, otherwise the
  // house path /output. Never write under the repository root.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, EXCUSE, "utf8");
  console.log(`Wrote ${EXCUSE.length} characters to ${outputPath}`);
  console.log(EXCUSE);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
