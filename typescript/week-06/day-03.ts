import { items, predict, train } from "./data.js";
const weights = train();
console.log("Learned coefficients [bias,bike,condition,age,carbon]:", weights.map((value) => Math.round(value)));
for (const item of items) console.log({ title: item.title, actual: item.price, predicted: Math.round(predict(item, weights)) });
