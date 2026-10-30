import { chat } from "../lib/llm.js";

const email = "Hi, I need to move our Friday demo to Monday. The analytics export is delayed. Please tell Maya and ask if 10:30 works.";
const answer = await chat([
  { role: "system", content: "You are a concise business writing assistant. Return a subject and a polished email." },
  { role: "user", content: `Turn this note into a professional email. Preserve every fact:\n\n${email}` },
]);
console.log(answer);
