// main.ts — The Funniest Gym Excuse (make.fun entry, @berkahmuse-2)
//
// Writes a single line — the funniest excuse for skipping the gym today —
// to /output/entry.txt. Fully deterministic: the same bytes on every run.
// No network, no environment secrets, no input files; everything the entry
// runs is in this repository.

import { mkdirSync, writeFileSync } from "node:fs";

// One line, 127 characters. The joke: leg day done entirely in my head
// yesterday left my legs "sore", so today I take the rest day I "earned".
// The payoff lands on the last few words.
const EXCUSE =
  "Skipping today — I did leg day in my head yesterday and my legs have been sore ever since, so I'm taking the rest day I earned.";

// Gate check, mirroring the competition's own gate: 1–200 characters,
// one line, not only whitespace. Fail loudly instead of writing bad output.
if (
  EXCUSE.length < 1 ||
  EXCUSE.length > 200 ||
  EXCUSE.includes("\n") ||
  EXCUSE.trim().length === 0
) {
  throw new Error(`Entry fails the gate: ${EXCUSE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to /output/entry.txt`);
