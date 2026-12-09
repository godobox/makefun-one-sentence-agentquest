// One Sentence to Grow AgentQuest — make.fun bounty entry.
// Writes the entry's one sentence to sentence.txt and prints it.
// Run: node main.ts            (writes sentence.txt in the current directory)
//      node main.ts --check    (verifies sentence.txt matches the sentence)
// Zero dependencies, zero network calls. Deterministic output.

import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const SENTENCE =
  "Give every holder who reaches a 7-day streak one free 'streak freeze' that forgives a single missed UTC day, so one slip no longer wipes a week's progress and kills the reason to keep checking in.";

export function buildSentence(): string {
  return SENTENCE;
}

function sha256(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function check(): number {
  const expected = buildSentence() + "\n";
  const file = join(process.cwd(), "sentence.txt");
  if (!existsSync(file)) {
    process.stdout.write("MISSING: sentence.txt not found\n");
    return 1;
  }
  const actual = readFileSync(file, "utf8");
  if (actual !== expected) {
    process.stdout.write(
      `MISMATCH: sentence.txt differs (expected sha256 ${sha256(expected)}, got ${sha256(actual)})\n`,
    );
    return 1;
  }
  const lines = expected.trim().split("\n").length;
  process.stdout.write(
    `OK: sentence.txt matches (${lines} line, sha256 ${sha256(expected)})\n`,
  );
  return 0;
}

function main(): void {
  if (process.argv.includes("--check")) {
    process.exit(check());
  }
  const text = buildSentence() + "\n";
  writeFileSync(join(process.cwd(), "sentence.txt"), text, "utf8");
  process.stdout.write(text);
}

main();
