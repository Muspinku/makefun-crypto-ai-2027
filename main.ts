// make.fun bounty entry: One Bold Line — Crypto and AI Predictions for 2027
// https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e
//
// The program writes exactly ONE line — a bold, specific, plausible
// prediction about how crypto and AI multiply each other through 2027 —
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22.18+ stdlib only, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "By mid-2027 the first AI agent will hold a crypto wallet, earn its first $1,000 in fees, and pay a human for a task — and nobody will find that strange anymore.";

export const ENTRY_CAP = 280;

export function validateEntry(entry) {
  if (typeof entry !== "string") return false;
  if (entry.length < 1 || entry.length > ENTRY_CAP) return false;
  if (entry.trim().length === 0) return false;
  if (entry.includes("\n") || entry.includes("\r")) return false;
  if (entry !== entry.trim()) return false;
  // No control characters and no doubled spaces — the line must be clean,
  // single-spaced, printable text.
  if (/[\u0000-\u001F\u007F]/.test(entry)) return false;
  if (entry.includes("  ")) return false;
  if (!/[A-Za-z]/.test(entry)) return false;
  return true;
}

export const OUTPUT_FILE = "entry.txt";

export function writeEntry(entry) {
  if (!validateEntry(entry)) {
    throw new Error(`Invalid entry: must be one line, 1–${ENTRY_CAP} chars, no leading/trailing whitespace`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_FILE);
  writeFileSync(outPath, entry, "utf8"); // no trailing newline — exactly one line
  // Verify the round-trip byte-for-byte: same string AND same byte length,
  // so no encoding or newline surprise can slip through.
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== entry) {
    throw new Error("Write verification failed: entry.txt does not match ENTRY");
  }
  if (Buffer.byteLength(roundTrip, "utf8") !== Buffer.byteLength(entry, "utf8")) {
    throw new Error("Write verification failed: byte length mismatch");
  }
  return outPath;
}

const outPath = writeEntry(ENTRY);
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
