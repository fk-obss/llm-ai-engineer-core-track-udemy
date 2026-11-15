import { chat } from "../lib/llm.js";

const candidate = `function median(values: number[]): number { const sorted = [...values].sort((a,b)=>a-b); const mid=Math.floor(sorted.length/2); return sorted.length % 2 ? sorted[mid]! : (sorted[mid-1]!+sorted[mid]!)/2; }`;
const review = await chat([
  { role: "system", content: "Review code against each requirement. Return JSON: {checks:[{requirement,pass,reason}],overall}. Be strict." },
  { role: "user", content: `Review this function. Requirements: rejects empty input; does not mutate; handles odd and even lengths; rejects non-finite values. Code:\n${candidate}` },
], { temperature: 0 });
console.log(review);
