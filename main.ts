// One-sentence entry: writes the sentence to entry.txt and sentence.txt.
// Output goes to MAKEFUN_OUTPUT_DIR when set, otherwise the current directory.
// --check verifies both files are present, byte-identical, and exactly the sentence.
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Give every holder who reaches a 7-day streak one free 'streak freeze' that forgives a single missed UTC day, so one slip no longer wipes a week's progress and kills the reason to keep checking in.";

const EXPECTED = SENTENCE + "\n";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();
  if (!dir.trim()) fail("output directory resolved to an empty path");
  return dir;
}

function validateSentence(): void {
  if (!SENTENCE.trim()) fail("sentence is empty");
  if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
    fail("sentence must be a single line");
  }
  if (SENTENCE.length > 1000) fail("sentence is unexpectedly long");
}

function writeFileAtomic(filePath: string, content: string): void {
  // Write to a temp file in the same directory, then rename, so a crash
  // can never leave a half-written entry behind.
  const tmpPath = `${filePath}.tmp`;
  writeFileSync(tmpPath, content, "utf8");
  renameSync(tmpPath, filePath);
}

function writeOutputs(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileAtomic(join(dir, "entry.txt"), EXPECTED);
  writeFileAtomic(join(dir, "sentence.txt"), EXPECTED);
}

function checkOutputs(dir: string): void {
  const entryPath = join(dir, "entry.txt");
  const sentencePath = join(dir, "sentence.txt");
  if (!existsSync(entryPath)) fail(`missing file: ${entryPath}`);
  if (!existsSync(sentencePath)) fail(`missing file: ${sentencePath}`);
  const entry = readFileSync(entryPath, "utf8");
  const sentence = readFileSync(sentencePath, "utf8");
  if (!entry) fail("entry.txt is empty");
  if (entry !== sentence) fail("entry.txt and sentence.txt differ");
  if (entry !== EXPECTED) fail("output does not match the expected sentence");
  console.log("check ok: entry.txt and sentence.txt are correct and identical");
}

function main(): void {
  validateSentence();
  const dir = resolveOutputDir();
  if (process.argv.includes("--check")) {
    checkOutputs(dir);
    return;
  }
  writeOutputs(dir);
  console.log(`wrote entry.txt and sentence.txt to ${dir}`);
}

main();
