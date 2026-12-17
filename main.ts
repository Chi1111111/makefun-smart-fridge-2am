// What Your Smart Fridge Judges You For at 2 AM
// The smart fridge reports to the family group chat about the fourth 2 AM door opening.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const entry = "Family update: fourth fridge opening since 2 AM. The leftovers would like it noted that they are, in fact, still the same leftovers.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = path.join(outputDir, "entry.txt");

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, entry + "\n", "utf8");

const saved = await readFile(outputPath, "utf8");
if (saved !== entry + "\n") {
  throw new Error("entry.txt does not match the intended entry");
}
if (entry.length > 200) {
  throw new Error("entry exceeds the 200-character limit");
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

console.log(entry);
console.log(`Characters: ${entry.length}`);
