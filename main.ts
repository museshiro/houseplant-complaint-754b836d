// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You said 'I'll water you tomorrow' seven tomorrows ago — even my soil has stopped believing you, and it's literally dirt.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
