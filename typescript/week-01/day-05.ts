import { chat } from "../lib/llm.js";

const company = "Northstar Bikes";
const links = [
  { title: "Our electric commuter bike", url: "https://northstar.example/bikes", description: "Low-maintenance electric bikes for city trips." },
  { title: "About Northstar", url: "https://northstar.example/about", description: "A small Canadian team building repairable bicycles." },
  { title: "Returns", url: "https://northstar.example/returns", description: "Warranty, returns and customer support." },
];
const brochure = await chat([
  { role: "system", content: "Create a factual company brochure. Use only supplied information; do not invent claims." },
  { role: "user", content: `Write a short, engaging brochure for ${company}. Use these pages:\n${JSON.stringify(links, null, 2)}` },
]);
console.log(brochure);
