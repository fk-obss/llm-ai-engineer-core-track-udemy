import { items } from "./data.js";
const average = items.reduce((sum, item) => sum + item.price, 0) / items.length;
console.log({ trainingRows: items.length, baselineMeanPrice: Math.round(average), featureExample: items[0] });
