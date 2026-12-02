// Sell Sunscreen to a Vampire — make.fun program/v1 entry.
//
// The whole entry is one line: a vampire's SPF 100 testimonial. He spent
// four hundred years pale, finally tanned in one summer, and now the other
// vampires think he is ill. The sunscreen and the vampire are unmistakable,
// the twist is on the vampire's problem (a tan reads as sickness in his
// world), and the sale is the result itself: he already bought it.
//
// The program writes that line to /output/entry.txt, byte for byte, every
// run. No input, no network, no clock, no randomness. The length guard keeps
// a future edit from silently breaking the gate (1-199 chars, sealed scorer).
import * as fs from "node:fs";

const LINE =
  "SPF 100, and I finally tanned. Four hundred years pale, one summer, and now the other vampires think I've been ill.";

if (LINE.length < 1 || LINE.length > 199 || LINE.trim() === "") {
  throw new Error(`line is ${LINE.length} chars, outside the 1-199 gate`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
