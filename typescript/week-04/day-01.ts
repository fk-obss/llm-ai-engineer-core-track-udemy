import { chat } from "../lib/llm.js";

const spec = "Write a TypeScript function `median(values: number[]): number` that rejects empty input, does not mutate the array, and handles even-length arrays. Return code only.";
const code = await chat([{ role: "system", content: "You write small, readable TypeScript functions. Follow requirements exactly." }, { role: "user", content: spec }]);
console.log("Generated proposal (review before use):\n", code);
