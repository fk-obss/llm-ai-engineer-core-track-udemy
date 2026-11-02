import { chat, estimateTokens, type ChatMessage } from "../lib/llm.js";

const history: ChatMessage[] = [
  { role: "system", content: "You answer briefly. You only know what appears in this conversation." },
  { role: "user", content: "My project is called Aurora and it tracks home energy use." },
  { role: "assistant", content: "Got it: Aurora tracks household energy use." },
  { role: "user", content: "What does Aurora track?" },
];
const prompt = history.map(({ role, content }) => `${role}: ${content}`).join("\n");
console.log(`Approximate prompt tokens: ${estimateTokens(prompt)} (rough estimate, tokenizer varies by model)`);
console.log(await chat(history));
