// Office Artifacts: The One-Line Placard Contest
// Writes a single museum placard line for an ordinary office object,
// treated as an ancient artifact, to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 180;

const CATALOGUE_DATE = "c. 1998";
const MATERIAL = "Steel, jammed";
const RITE = "the Binding";
const DONOR = "Accounts Payable";

const PLACARD =
  `Stapler, ${CATALOGUE_DATE}. ${MATERIAL}. Ritual instrument of ${RITE}, ` +
  "by which two pages were joined until death or audit. Donated by " +
  `${DONOR}, who never asked for it back.`;

// The gate requires UTF-8 text of 1-180 characters, not only whitespace.
function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Placard must not be only whitespace.");
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `Placard must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}.`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("Placard must be a single line.");
  }
}

function main(): void {
  const text = PLACARD.trim();
  validateEntry(text);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  // Read the file back byte-for-byte and confirm what was written.
  const roundTrip = readFileSync(OUTPUT_PATH, "utf8");
  if (roundTrip !== text) {
    throw new Error("Read-back mismatch: entry.txt does not match the placard.");
  }
  validateEntry(roundTrip);
  console.log(`Wrote ${text.length} characters to ${OUTPUT_PATH}`);
}

main();
