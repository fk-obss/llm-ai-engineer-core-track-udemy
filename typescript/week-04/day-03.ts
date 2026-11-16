import { chat } from "../lib/llm.js";

const task = "Explain why a JavaScript array sort needs a numeric comparator.";
const prompts = ["Answer in one sentence.", "Teach a beginner using an example, then state one common bug."];
for (const instruction of prompts) {
  const started = performance.now();
  const answer = await chat([{ role: "system", content: instruction }, { role: "user", content: task }], { temperature: 0.2 });
  console.log({ instruction, latencyMs: Math.round(performance.now() - started), chars: answer.length, answer });
}
