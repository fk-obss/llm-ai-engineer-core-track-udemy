export type Item = { title: string; category: string; condition: number; ageYears: number; price: number };
export const items: Item[] = [
  { title: "Road bike carbon", category: "bike", condition: 9, ageYears: 1, price: 1500 },
  { title: "Road bike aluminum", category: "bike", condition: 7, ageYears: 4, price: 650 },
  { title: "City bike", category: "bike", condition: 6, ageYears: 5, price: 400 },
  { title: "Mountain bike", category: "bike", condition: 8, ageYears: 2, price: 900 },
  { title: "Gaming laptop", category: "computer", condition: 8, ageYears: 2, price: 850 },
  { title: "Office laptop", category: "computer", condition: 6, ageYears: 5, price: 300 },
  { title: "Creator laptop", category: "computer", condition: 9, ageYears: 1, price: 1400 },
  { title: "Mini desktop", category: "computer", condition: 7, ageYears: 3, price: 550 },
];

// Multiple linear regression via gradient descent. Categorical variable is encoded as a bike indicator.
export function train(epochs = 8_000, learningRate = 0.01): number[] {
  const weights = [0, 0, 0, 0, 0];
  const featureRows = items.map((item) => [1, item.category === "bike" ? 1 : 0, item.condition, item.ageYears, item.title.toLowerCase().includes("carbon") ? 1 : 0]);
  const scale = 1 / Math.max(...items.map((item) => item.price));
  for (let epoch = 0; epoch < epochs; epoch++) {
    const gradients = weights.map(() => 0);
    for (let i = 0; i < items.length; i++) {
      const row = featureRows[i]!;
      const error = row.reduce((sum, value, index) => sum + value * weights[index]!, 0) - items[i]!.price * scale;
      row.forEach((value, index) => { gradients[index] = gradients[index]! + (2 / items.length) * error * value; });
    }
    weights.forEach((_, index) => { weights[index] = weights[index]! - learningRate * gradients[index]!; });
  }
  return weights.map((weight) => weight / scale);
}

export function predict(item: Omit<Item, "price">, weights = train()): number {
  const row = [1, item.category === "bike" ? 1 : 0, item.condition, item.ageYears, item.title.toLowerCase().includes("carbon") ? 1 : 0];
  return Math.max(0, row.reduce((sum, value, index) => sum + value * weights[index]!, 0));
}
