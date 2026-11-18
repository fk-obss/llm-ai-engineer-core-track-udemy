import { chunkDocuments, type Document } from "./rag.js";
const handbook: Document[] = [{ id: "policy", text: "Remote employees can work from another country for up to 15 working days per year with manager approval. Security training must be current." }];
for (const chunk of chunkDocuments(handbook, 12, 2)) console.log(chunk.id, chunk.text);
