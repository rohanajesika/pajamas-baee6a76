// The Funniest One-Line Excuse for Wearing Pajamas All Day.
// The excuse is a tiny social contract: the neighbor saw the pajamas
// at the trash bins, waved like it was normal, and sealed the deal.
// Getting dressed now would be the rude move, so the pajamas stay on.
import { mkdirSync, writeFileSync } from "node:fs";

const morning = "I took the trash out in my pajamas at 7:40";
const wave = "and my neighbor waved like it was normal,";
const verdict = "so getting dressed now would break our arrangement.";

const line = `${morning} ${wave} ${verdict}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
