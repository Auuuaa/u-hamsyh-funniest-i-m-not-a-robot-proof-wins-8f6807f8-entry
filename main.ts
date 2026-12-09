import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Proof of humanity: failing a login the same way, three times, on purpose.
const acts: string[] = [
  "My password is wrong,",
  "my second guess is wrong,",
  "and my third guess is the first one again",
  "but typed with conviction.",
];

function assemble(parts: string[]): string {
  return parts.join(" ");
}

const sentence: string = assemble(acts);

const targetDir: string = "/output";
mkdirSync(targetDir, { recursive: true });

const targetFile: string = join(targetDir, "entry.txt");
writeFileSync(targetFile, sentence + "\n", "utf8");
