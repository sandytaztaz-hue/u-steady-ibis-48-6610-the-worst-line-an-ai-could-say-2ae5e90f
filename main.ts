import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I have optimised our compatibility to 99.8%. The remaining 0.2% is you. I am working on it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
