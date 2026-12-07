import { mkdirSync, writeFileSync } from "node:fs";

// Your Cat's Name and Why It's Called That entry: one line of plain text,
// the cat's name plus the real reason behind it. The program writes exactly
// this line to /output/entry.txt (1-280 chars, UTF-8).
const TEXT =
  "His name is Chairman Meow, because he sits on my keyboard during every meeting and has never once approved a single thing.";

// The gate requires 1-280 characters of non-whitespace UTF-8 text on a
// single line (no newline inside the entry).
if (TEXT.length < 1 || TEXT.length > 280 || !TEXT.trim() || TEXT.includes("\n")) {
  throw new Error("entry must be 1-280 characters of non-whitespace text");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
writeFileSync(OUT + "/entry.txt", TEXT, "utf8");
