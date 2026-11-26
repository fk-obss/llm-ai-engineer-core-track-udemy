import { predict } from "./data.js";
const listing = { title: "Carbon road bike", category: "bike", condition: 8, ageYears: 3 } as const;
console.log({ listing, estimatedPrice: Math.round(predict(listing)) });
