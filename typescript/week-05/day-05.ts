import { answerWithSources, chunkDocuments, type Document } from "./rag.js";
const docs: Document[] = [{ id: "handbook-01", text: "Vacation policy: employees have 20 paid days annually. Requests should be made two weeks before leave." }];
console.log(await answerWithSources("How early should I request vacation?", chunkDocuments(docs, 18, 3)));
