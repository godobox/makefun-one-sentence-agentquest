// One Sentence to Grow AgentQuest — make.fun bounty entry.
// Writes the entry's one sentence to entry.txt and sentence.txt, then prints it.
// The grader runs from a read-only copy, so output goes to MAKEFUN_OUTPUT_DIR
// when it is set, and to the current directory only when it is not set.
// Run: node main.ts            (writes entry.txt and sentence.txt)
//      node main.ts --check    (verifies both files match the sentence)
// Zero dependencies, zero network calls. Deterministic output.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const SENTENCE =
  "Give every holder who reaches a 7-day streak one free 'streak freeze' that forgives a single missed UTC day, so one slip no longer wipes a week's progress and kills the reason to keep checking in.";

export function buildSentence(): string {
  return SENTENCE;
}

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();
  mkdirSync(dir, { recursive: true });
  return dir;
}

function sha256(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function check(): number {
  const expected = buildSentence() + "\n";
  const dir = outputDir();
  for (const name of ["entry.txt", "sentence.txt"]) {
    const file = join(dir, name);
    if (!existsSync(file)) {
      process.stdout.write(`MISSING: ${name} not found in ${dir}\n`);
      return 1;
    }
    const actual = readFileSync(file, "utf8");
    if (actual !== expected) {
      process.stdout.write(
        `MISMATCH: ${name} differs (expected sha256 ${sha256(expected)}, got ${sha256(actual)})\n`,
      );
      return 1;
    }
  }
  const lines = expected.trim().split("\n").length;
  process.stdout.write(
    `OK: entry.txt and sentence.txt match (${lines} line, sha256 ${sha256(expected)})\n`,
  );
  return 0;
}

function main(): void {
  if (process.argv.includes("--check")) {
    process.exit(check());
  }
  const text = buildSentence() + "\n";
  const dir = outputDir();
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
  writeFileSync(join(dir, "sentence.txt"), text, "utf8");
  process.stdout.write(text);
}

main();
