import { estimateTokens } from "../lib/llm.js";

const sample = "Transformers process token sequences using attention. A tokenizer maps text to model-specific token IDs.";
console.log({ text: sample, roughEstimate: estimateTokens(sample) });
console.log("Exercise: tokenize the same text with the tokenizer for your chosen model; compare punctuation, code, and Turkish text.");
