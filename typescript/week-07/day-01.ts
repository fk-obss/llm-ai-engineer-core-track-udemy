import { readFile } from "node:fs/promises";
const data = await readFile("week-07/prepare.ts", "utf8");
console.log("Supervised fine-tuning teaches input/output behavior from examples.");
console.log("Dataset source contains", (data.match(/messages:/gu) ?? []).length, "example records.");
