import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry, I wasn't asleep, I was stress-testing our disaster plan, and the meeting surviving without me is excellent news for everyone.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
