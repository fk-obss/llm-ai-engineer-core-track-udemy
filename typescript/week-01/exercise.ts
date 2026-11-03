import { chat } from "../lib/llm.js";

// Exercise: change this note and inspect how the system prompt affects tone and detail.
const incomingNote = "Replace this with your own rough meeting note.";
const suggestions = await chat([
  { role: "system", content: "Write three distinct, concise email subject lines. Return a JSON string array only." },
  { role: "user", content: incomingNote },
], { temperature: 0.7 });
const parsed: unknown = JSON.parse(suggestions.replace(/^```json\s*|```$/gmu, ""));
if (!Array.isArray(parsed) || parsed.length !== 3 || !parsed.every((item) => typeof item === "string")) {
  throw new Error("Expected exactly three subject lines.");
}
console.log(parsed.map((subject, index) => `${index + 1}. ${subject}`).join("\n"));
