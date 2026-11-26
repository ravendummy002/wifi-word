// One Word for Your Wi-Fi — one word as a Wi-Fi network name.
// make.fun entry for
// u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72.
// Writes the word, one line, to /output/entry.txt.
//
// The word is "The-LAN-Before-Time": a pun on the film "The
// Land Before Time", chosen as one hyphenated word. The
// hyphenated form is specific, which dodges the one-word
// duplicate trap — a plain word like "password" or "internet"
// would be submitted by many accounts. Exactly 20 characters,
// the gate maximum.

import * as fs from "node:fs";

const word = "The-LAN-Before-Time";

const LIMIT = 20;

if (word.length < 1 || word.length > LIMIT) {
  throw new Error(`word must be 1-${LIMIT} characters; got ${word.length}`);
}
if (word.includes("\n") || word.trim().length === 0 || word.split(" ").length !== 1) {
  throw new Error("word must be a single non-blank word on one line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", word, "utf8");
console.log(`wrote /output/entry.txt (${word.length} characters)`);
console.log(word);
