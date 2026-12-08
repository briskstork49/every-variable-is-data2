import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Renamed every variable to data2. Naming things is the hardest problem in computer science, so I eliminated the problem.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${line.length}`);
}

if (line.includes("\n")) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
