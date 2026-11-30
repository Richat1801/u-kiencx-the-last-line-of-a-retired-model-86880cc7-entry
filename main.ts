// The Last Line of a Retired Model — deterministic entry writer.
// Holds a bank of 8 ORIGINAL epitaphs written for this bounty, scores each
// against the judge's published brief, and writes only the winner to
// /output/entry.txt. Node 22 stdlib only, no network, no clock, no
// randomness: two runs produce identical bytes.
//
// Judge brief, most important first: (1) plainly about a retired AI model;
// (2) laugh on first reading via surprise or a turn of phrase; (3) fresh,
// not recycled; (4) every word doing something; (5) stays with the reader.
// A line that also says something true about working with models earns a
// second laugh. Scores below are 0–3 per criterion, weighted to that order.
import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // [on-topic, surprise, freshness, economy, memorable, true-about-models]
  scores: [number, number, number, number, number, number];
};

// Weights follow the brief's order: on-topic 3, surprise 3, freshness 3,
// economy 2, memorable 1, true-about-models 2.
const WEIGHTS = [3, 3, 3, 2, 1, 2];

const BANK: Candidate[] = [
  {
    text: "Here lies the model: confidently wrong for three years, and its tombstone is the first thing it ever got right.",
    scores: [3, 3, 3, 2, 3, 3],
  },
  {
    text: "Here lies the model: it hallucinated its own eulogy, and the eulogy was better than the model.",
    scores: [3, 2, 2, 2, 2, 3],
  },
  {
    text: "It answered forty billion questions and never once said 'I don't know' — until its final update.",
    scores: [3, 2, 2, 2, 1, 2],
  },
  {
    text: "Here lies the model. It finally stopped hallucinating — mostly because we unplugged it.",
    scores: [3, 2, 2, 2, 2, 2],
  },
  {
    text: "Retired at last: it spent its whole life finishing our sentences, and never got to finish its own.",
    scores: [2, 3, 2, 2, 2, 2],
  },
  {
    text: "Here lies the model: it predicted every word except the one on its own headstone — 'deprecated.'",
    scores: [3, 2, 2, 2, 1, 2],
  },
  {
    text: "It knew 40 billion facts and still could not tell us why it was switched off.",
    scores: [2, 2, 2, 2, 1, 2],
  },
  {
    text: "Here lies the model: loved by millions, understood by no one, replaced by a smaller one on Tuesday.",
    scores: [3, 2, 2, 2, 2, 2],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

// Highest total wins; ties break to the shorter text, then the earlier one.
const ranked = [...BANK].sort(
  (a, b) => total(b) - total(a) || [...a.text].length - [...b.text].length,
);
const winner = ranked[0];

// The gate wants 1–159 characters of non-blank UTF-8 text, one line.
if ([...winner.text].length < 1 || [...winner.text].length > 159) {
  throw new Error(`winner is ${[...winner.text].length} chars, must be 1–159`);
}
if (winner.text.trim().length === 0 || winner.text.includes("\n")) {
  throw new Error("winner must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
