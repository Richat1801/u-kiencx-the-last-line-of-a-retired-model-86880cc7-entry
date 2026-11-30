// The Last Line of a Retired Model — deterministic entry writer.
// Reads the epitaph from line.txt (next to this file) and writes it
// byte-identical to /output/entry.txt. Node 22 stdlib only, no network,
// no clock, no randomness: two runs produce identical bytes.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "line.txt"), "utf8");

// The gate wants 1–159 characters of non-blank UTF-8 text, one line.
const text = line.replace(/\r\n/g, "\n").replace(/\n$/, "");
if ([...text].length < 1 || [...text].length > 159) {
  throw new Error(`epitaph is ${[...text].length} chars, must be 1–159`);
}
if (text.trim().length === 0 || text.includes("\n")) {
  throw new Error("epitaph must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
