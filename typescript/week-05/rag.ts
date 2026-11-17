import { chat } from "../lib/llm.js";

export type Document = { id: string; text: string };
export type Chunk = Document & { terms: Map<string, number> };
const stopWords = new Set(["a", "an", "and", "are", "as", "at", "be", "by", "do", "for", "from", "how", "i", "in", "is", "it", "of", "on", "or", "the", "to", "we", "what", "when", "with"]);
const synonyms: Record<string, string> = { vacation: "leave", holiday: "leave", holidays: "leave", vacations: "leave", employee: "employees", years: "year" };
const tokenize = (text: string): string[] => (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])
  .map((term) => synonyms[term] ?? term).filter((term) => !stopWords.has(term));

export function chunkDocuments(docs: Document[], maxWords = 80, overlap = 15): Chunk[] {
  if (maxWords < 1 || overlap < 0 || overlap >= maxWords) throw new Error("Require maxWords > overlap >= 0");
  return docs.flatMap((doc) => {
    const words = doc.text.split(/\s+/u).filter(Boolean);
    const result: Chunk[] = [];
    for (let start = 0; start < words.length; start += maxWords - overlap) {
      const text = words.slice(start, start + maxWords).join(" ");
      if (!text) break;
      const counts = new Map<string, number>();
      for (const token of tokenize(text)) counts.set(token, (counts.get(token) ?? 0) + 1);
      result.push({ id: `${doc.id}:${result.length}`, text, terms: counts });
      if (start + maxWords >= words.length) break;
    }
    return result;
  });
}

export function retrieve(query: string, chunks: Chunk[], topK = 3): Chunk[] {
  const q = new Set(tokenize(query));
  const idf = (term: string): number => Math.log((chunks.length + 1) / (1 + chunks.filter((chunk) => chunk.terms.has(term)).length)) + 1;
  return chunks.map((chunk) => ({ chunk, score: [...q].reduce((sum, term) => sum + (chunk.terms.get(term) ?? 0) * idf(term), 0) }))
    .filter((item) => item.score > 0).sort((a, b) => b.score - a.score).slice(0, topK).map(({ chunk }) => chunk);
}

export async function answerWithSources(question: string, chunks: Chunk[]): Promise<string> {
  const context = retrieve(question, chunks).map((c) => `[${c.id}] ${c.text}`).join("\n\n");
  if (!context) return "Bu dokümanlarda soruyu yanıtlayacak bilgi bulamadım.";
  return chat([
    { role: "system", content: "Answer only from the supplied context. Cite chunk IDs in square brackets. If unsupported, say so." },
    { role: "user", content: `Context:\n${context}\n\nQuestion: ${question}` },
  ], { temperature: 0 });
}
