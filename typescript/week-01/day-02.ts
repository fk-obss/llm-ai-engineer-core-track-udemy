import { chat } from "../lib/llm.js";

const topic = process.argv.slice(2).join(" ") || "why language models sometimes make things up";
const result = await chat([
  { role: "system", content: "Explain technical ideas to a curious high-school student. Use one analogy and one limitation." },
  { role: "user", content: `Explain: ${topic}` },
], { temperature: 0.6, maxTokens: 350 });
console.log(result);
