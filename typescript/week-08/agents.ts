import { chat } from "../lib/llm.js";
import { chunkDocuments, retrieve, type Document } from "../week-05/rag.js";

export type Listing = { id: string; title: string; description: string; price: number; typicalPrice: number };
export const listings: Listing[] = [
  { id: "B-101", title: "City commuter bicycle", description: "7-speed city bike, recently serviced, size medium.", price: 260, typicalPrice: 420 },
  { id: "B-102", title: "Carbon road bicycle", description: "Lightweight road bike, good condition, age 2 years.", price: 900, typicalPrice: 1250 },
  { id: "L-201", title: "Office laptop", description: "13-inch laptop, 16GB memory, battery holds charge.", price: 480, typicalPrice: 450 },
];
const policies: Document[] = [
  { id: "returns", text: "Inspect a used item in person before paying. The marketplace does not guarantee seller claims. Never send deposits outside the platform." },
  { id: "pricing", text: "A deal score is a rough comparison to similar listings, not a professional appraisal. Check condition, age, and local market prices." },
];

export async function classify(request: string): Promise<"deal" | "policy" | "general"> {
  const output = await chat([{ role: "system", content: "Classify request as exactly one word: deal, policy, general." }, { role: "user", content: request }], { temperature: 0 });
  const category = output.toLowerCase().match(/deal|policy|general/u)?.[0];
  return category === "deal" || category === "policy" ? category : "general";
}

export function scanDeals(): Array<Listing & { discountPercent: number }> {
  return listings.map((listing) => ({ ...listing, discountPercent: Math.round((1 - listing.price / listing.typicalPrice) * 100) }))
    .filter((listing) => listing.discountPercent >= 20).sort((a, b) => b.discountPercent - a.discountPercent);
}

export async function answerPolicy(question: string): Promise<string> {
  const docs = chunkDocuments(policies);
  const context = retrieve(question, docs).map((doc) => `[${doc.id}] ${doc.text}`).join("\n");
  if (!context) return "I could not find a matching policy.";
  return chat([{ role: "system", content: "Answer only using policy text. Cite the policy ID. If the context is insufficient, say so." }, { role: "user", content: `Policy:\n${context}\nQuestion: ${question}` }], { temperature: 0 });
}

export async function specialist(request: string): Promise<string> {
  const category = await classify(request);
  if (category === "deal") return JSON.stringify(scanDeals(), null, 2);
  if (category === "policy") return answerPolicy(request);
  return chat([{ role: "system", content: "You are a helpful marketplace assistant. Do not purchase items or invent listing details." }, { role: "user", content: request }]);
}
