import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Midnight Red Build: Funniest Agent Excuse — one line, 1–180 characters.
// No trailing newline: the file is exactly the line, nothing else.
const LINE =
  "Midnight, build still red — my last commit was so confident the flaky test failed out of respect, and the badge is just blushing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the file must be exactly the line, one line,
// 1–180 characters, valid UTF-8. Fail loudly instead of shipping a bad file.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) throw new Error("read-back mismatch");
if (written !== written.trim()) throw new Error("entry has leading or trailing whitespace");
if (LINE.length < 1 || LINE.length > 180) throw new Error("line out of range");
if (LINE.includes("\n")) throw new Error("line must be a single line");
