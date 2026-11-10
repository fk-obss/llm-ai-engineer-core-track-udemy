import { requiredEnv } from "../lib/env.js";

const token = requiredEnv("HUGGINGFACE_TOKEN");
const model = process.env.HF_MODEL ?? "HuggingFaceTB/SmolLM3-3B";
const response = await fetch(`https://router.huggingface.co/v1/chat/completions`, {
  method: "POST", headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
  body: JSON.stringify({ model, messages: [{ role: "user", content: "Explain what a transformer model does in three sentences." }], max_tokens: 180 }),
});
const result = await response.json() as { choices?: Array<{ message?: { content?: string } }>; error?: string };
if (!response.ok) throw new Error(`Inference failed (${response.status}): ${result.error ?? JSON.stringify(result)}`);
console.log(result.choices?.[0]?.message?.content ?? result);
