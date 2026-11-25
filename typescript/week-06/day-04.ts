import { items, predict } from "./data.js";
const errors = items.map((item) => Math.abs(item.price - predict(item)));
const mae = errors.reduce((sum, error) => sum + error, 0) / errors.length;
console.log({ meanAbsoluteError: Math.round(mae), warning: "This tiny demo evaluates on training data; use a held-out set for honest estimates." });
