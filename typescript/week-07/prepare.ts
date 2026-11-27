import { mkdir, writeFile } from "node:fs/promises";

type Example = { messages: Array<{ role: "system" | "user" | "assistant"; content: string }> };
const examples: Example[] = [
  { messages: [{ role: "system", content: "Estimate a fair used-item price. Return JSON only." }, { role: "user", content: "Item: road bicycle; condition 8/10; age 2 years." }, { role: "assistant", content: "{\"estimatedPrice\":850,\"currency\":\"USD\"}" }] },
  { messages: [{ role: "system", content: "Estimate a fair used-item price. Return JSON only." }, { role: "user", content: "Item: office laptop; condition 6/10; age 5 years." }, { role: "assistant", content: "{\"estimatedPrice\":300,\"currency\":\"USD\"}" }] },
  { messages: [{ role: "system", content: "Estimate a fair used-item price. Return JSON only." }, { role: "user", content: "Item: carbon road bicycle; condition 9/10; age 1 year." }, { role: "assistant", content: "{\"estimatedPrice\":1500,\"currency\":\"USD\"}" }] },
];
await mkdir("week-07/data", { recursive: true });
await writeFile("week-07/data/train.jsonl", examples.map((example) => JSON.stringify(example)).join("\n") + "\n");
console.log(`Wrote ${examples.length} supervised examples to week-07/data/train.jsonl`);
