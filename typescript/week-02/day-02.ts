import { createServer } from "node:http";
import { chat } from "../lib/llm.js";

const html = `<!doctype html><meta charset="utf-8"><title>TS LLM Chat</title>
<style>body{font:16px system-ui;max-width:700px;margin:3rem auto}textarea{width:100%;height:6rem}pre{white-space:pre-wrap;background:#f2f2f2;padding:1rem}</style>
<h1>TypeScript Chat</h1><textarea id="q" placeholder="Ask something"></textarea><button id="b">Send</button><pre id="a"></pre>
<script>document.querySelector('#b').onclick=async()=>{const a=document.querySelector('#a');a.textContent='Thinking…';const r=await fetch('/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({message:document.querySelector('#q').value})});const d=await r.json();a.textContent=d.answer||d.error;}</script>`;
const server = createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/") { res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(html); return; }
  if (req.method !== "POST" || req.url !== "/chat") { res.writeHead(404).end("Not found"); return; }
  let body = "";
  for await (const chunk of req) body += chunk;
  try {
    const data = JSON.parse(body) as { message?: unknown };
    if (typeof data.message !== "string" || data.message.length > 4_000) throw new Error("message must be text under 4000 characters");
    const answer = await chat([{ role: "user", content: data.message }]);
    res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ answer }));
  } catch (error) {
    res.writeHead(400, { "content-type": "application/json" }).end(JSON.stringify({ error: error instanceof Error ? error.message : "Request failed" }));
  }
});
server.listen(3000, () => console.log("Open http://localhost:3000"));
