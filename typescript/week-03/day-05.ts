import { chat } from "../lib/llm.js";

type Minutes = { title: string; summary: string; decisions: string[]; actions: Array<{ owner: string; task: string; due: string | null }> };
const transcript = `Mina: We will launch the beta on June 12. Omar will prepare onboarding by June 5. The team agreed to postpone dark mode. Mina will confirm the customer list tomorrow.`;
const raw = await chat([
  { role: "system", content: "Extract meeting notes as JSON with title, summary, decisions (strings), actions (owner, task, due ISO date or null). Never invent missing dates." },
  { role: "user", content: transcript },
], { temperature: 0 });
const notes = JSON.parse(raw.replace(/^```json\s*|```$/gmu, "")) as Minutes;
if (typeof notes.title !== "string" || !Array.isArray(notes.actions) || !Array.isArray(notes.decisions)) throw new Error("Invalid meeting notes schema");
console.log(JSON.stringify(notes, null, 2));
