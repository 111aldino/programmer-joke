import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "I fixed the bug by deleting the feature, and users called it our best update ever.", "utf8");
