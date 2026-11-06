import { chat, type ChatMessage } from "../lib/llm.js";

const turns = ["I'm planning a three-day trip to Vancouver.", "I like museums and vegetarian food.", "Can you suggest a day-two plan?"];
const history: ChatMessage[] = [{ role: "system", content: "You are a travel assistant. Ask when essential details are missing; never book anything." }];
for (const userText of turns) {
  history.push({ role: "user", content: userText });
  const answer = await chat(history);
  history.push({ role: "assistant", content: answer });
  console.log(`\nUser: ${userText}\nAssistant: ${answer}`);
}
