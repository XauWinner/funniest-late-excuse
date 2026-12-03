#!/usr/bin/env node
/**
 * Funniest Late Excuse: One Sentence, Judged — writes one funny late-excuse
 * sentence to /output/entry.txt. Deterministic: the same line, byte for
 * byte, every run. Node 22, no dependencies.
 */
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — a squirrel stole my presentation, ran it up a tree, and now 12 squirrels are debating my Q3 numbers.";

function main(): void {
  // Gate guard: the line must be a non-empty UTF-8 string of 1-199 bytes,
  // with no newline, and exactly one sentence. Rejects a bad constant
  // before anything is written.
  if (typeof LINE !== "string") {
    throw new Error(`LINE must be a string, got ${typeof LINE}`);
  }
  if (Buffer.byteLength(LINE, "utf8") < 1 || Buffer.byteLength(LINE, "utf8") > 199) {
    throw new Error(
      `LINE must be 1-199 bytes, got ${Buffer.byteLength(LINE, "utf8")}`,
    );
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("LINE must not contain a newline");
  }
  // Control characters (tab, bell, escape, ...) would corrupt the single
  // line the scorer reads, so reject them outright.
  if (/[\x00-\x1F\x7F]/.test(LINE)) {
    throw new Error("LINE must not contain control characters");
  }
  if (!LINE.trim()) {
    throw new Error("LINE must not be only whitespace");
  }
  const body = LINE.replace(/[.!?]$/, "");
  if (/[.!?]/.test(body)) {
    throw new Error("LINE must be exactly one sentence");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
