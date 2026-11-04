import { chat } from "../lib/llm.js";

console.log(await chat([{ role: "user", content: "In one paragraph, what is an LLM API?" }]));
console.log("Try another provider by changing LLM_BASE_URL / LLM_API_KEY / LLM_MODEL in .env.");
