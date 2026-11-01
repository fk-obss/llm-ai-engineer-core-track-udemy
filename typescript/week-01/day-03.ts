import { chat } from "../lib/llm.js";

const url = process.argv[2] ?? "https://example.com";
const response = await fetch(url, { headers: { "user-agent": "typescript-learning-course/1.0" } });
if (!response.ok) throw new Error(`Page fetch failed: ${response.status}`);
const html = await response.text();
const text = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/giu, " ")
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/giu, " ")
  .replace(/<[^>]+>/gu, " ").replace(/&nbsp;|&#160;/giu, " ")
  .replace(/&amp;/giu, "&").replace(/&lt;/giu, "<").replace(/&gt;/giu, ">")
  .replace(/\s+/gu, " ").trim().slice(0, 12_000);
console.log(await chat([
  { role: "system", content: "Summarize web pages faithfully. Separate stated facts from suggestions." },
  { role: "user", content: `Summarize this page in five bullets:\n\n${text}` },
]));
