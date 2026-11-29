import { chat } from "../lib/llm.js";
console.log(await chat([{ role: "system", content: "Estimate the likely USD resale price from item descriptions. Return JSON with estimatedPrice and uncertainty. You are a baseline, not fine-tuned." }, { role: "user", content: "Used road bicycle, condition 8/10, age 2 years." }], { temperature: 0 }));
