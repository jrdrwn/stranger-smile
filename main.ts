import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "You have no idea how much better this ordinary Tuesday got the moment you smiled at a total stranger who really needed it \u2014 that stranger was me.";

if (process.argv.includes("--verify")) {
  const chars = [...SENTENCE].length;
  const sentences = SENTENCE.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  console.log(`sentence: ${SENTENCE}`);
  console.log(`chars: ${chars}`);
  console.log(`sentences: ${sentences}`);
  console.log(chars >= 1 && chars <= 280 && sentences === 1 ? "gate: PASS" : "gate: FAIL");
  process.exit(0);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
