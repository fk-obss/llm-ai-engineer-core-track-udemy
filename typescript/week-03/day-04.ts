import { chat } from "../lib/llm.js";

for (const maxTokens of [80, 250]) {
  const start = performance.now();
  const output = await chat([{ role: "user", content: "Explain attention in transformers. Include one example." }], { maxTokens, temperature: 0.2 });
  console.log({ maxTokens, elapsedMs: Math.round(performance.now() - start), output });
}
