import { chunkDocuments, retrieve, type Document } from "./rag.js";
const docs: Document[] = [{ id: "a", text: "Annual leave is 20 paid days." }, { id: "b", text: "Submit expenses with receipts within 30 days." }];
const cases = [{ q: "How many leave days?", expected: "a" }, { q: "When submit receipts?", expected: "b" }];
const chunks = chunkDocuments(docs);
const hits = cases.map(({ q, expected }) => ({ q, expected, found: retrieve(q, chunks, 1)[0]?.id.split(":")[0] }));
const recallAt1 = hits.filter(({ expected, found }) => found === expected).length / hits.length;
console.log({ hits, recallAt1 });
