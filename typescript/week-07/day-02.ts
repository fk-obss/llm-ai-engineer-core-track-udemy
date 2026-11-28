import { readFile } from "node:fs/promises";
const lines = (await readFile("week-07/data/train.jsonl", "utf8")).trim().split(/\r?\n/u);
const examples = lines.map((line) => JSON.parse(line) as { messages: Array<{ role: string; content: string }> });
console.log({ examples: examples.length, rolesPerExample: examples.map(({ messages }) => messages.map(({ role }) => role)), chars: lines.reduce((sum, line) => sum + line.length, 0) });
