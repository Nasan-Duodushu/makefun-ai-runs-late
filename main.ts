// One Line, One Excuse: The AI Runs Late — a single-line excuse an AI
// assistant gives for being late to work, under 140 characters.
// The joke turns on machine logic taken literally: an assistant earnestly
// debating feelings with a kitchen appliance, then losing the debate.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = OUT_DIR + "/entry.txt";
const MAX_CHARS = 140;

const EXCUSE =
  "I spent 47 minutes explaining to a toaster why it can't feel feelings, and it won the argument.";

function charCount(text: string): number {
  return [...text].length;
}

function validate(text: string): number {
  const n = charCount(text);
  if (n < 1 || n > MAX_CHARS) {
    throw new Error("excuse is " + n + " chars, must be 1-" + MAX_CHARS);
  }
  if (text.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
  return n;
}

function main(): void {
  const n = validate(EXCUSE);
  if (!existsSync(OUT_DIR)) {
    mkdirSync(OUT_DIR, { recursive: true });
  }
  writeFileSync(OUT_FILE, EXCUSE, "utf8");
  console.log("wrote " + n + " chars to " + OUT_FILE);
}

main();
