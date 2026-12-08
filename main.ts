import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Renamed every variable to data2. Naming things is the hardest problem in computer science, so I eliminated the problem.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
