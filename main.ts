import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one excuse for a missed deadline, sayable out loud.
const entry =
  "My alarm went off, I snoozed it, and then my bed filed a formal complaint about me leaving.";

if (entry.trim().length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
