import { answerWithSources, chunkDocuments, type Document } from "./rag.js";
const docs: Document[] = [{ id: "benefits", text: "The learning budget is 1200 dollars each calendar year. Managers approve expenses before purchase." }, { id: "health", text: "Health coverage starts on the first day of the month after employment begins." }];
console.log(await answerWithSources(process.argv.slice(2).join(" ") || "What is the yearly learning budget?", chunkDocuments(docs)));
