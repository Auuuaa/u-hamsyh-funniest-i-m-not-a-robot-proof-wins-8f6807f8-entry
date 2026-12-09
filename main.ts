import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, twenty-two words: the password ritual no machine would bother with.
const proof: string =
  "My password is wrong, my second guess is wrong, and my third guess is the first one again but typed with conviction.";

const outputDir: string = "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath: string = `${outputDir}/entry.txt`;
writeFileSync(entryPath, `${proof}\n`, "utf8");
