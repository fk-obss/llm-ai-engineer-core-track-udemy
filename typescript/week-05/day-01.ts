import { chunkDocuments, retrieve, type Document } from "./rag.js";

const docs: Document[] = [
  { id: "leave", text: "Employees receive 20 days of paid annual leave. Request leave in the HR portal at least two weeks in advance." },
  { id: "remote", text: "The company supports remote work. Teams agree on core collaboration hours from 10:00 to 14:00." },
  { id: "expenses", text: "Submit business expenses with receipts within 30 days using the finance form." },
];
console.log(retrieve("How many vacation days do employees get?", chunkDocuments(docs)));
