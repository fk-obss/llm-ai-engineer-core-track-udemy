import type { FunctionTool } from "../lib/llm.js";

export const airlineTools: FunctionTool[] = [
  {
    type: "function",
    function: {
      name: "find_flight",
      description: "Search fictional sample flights. This tool never books or purchases a ticket.",
      parameters: {
        type: "object",
        properties: {
          from: { type: "string", description: "Departure city" },
          to: { type: "string", description: "Destination city" },
          date: { type: "string", description: "Travel date in natural language or YYYY-MM-DD" },
        },
        required: ["from", "to"],
        additionalProperties: false,
      },
    },
  },
  {
    type: "function",
    function: {
      name: "weather",
      description: "Get fictional sample weather for a city.",
      parameters: {
        type: "object",
        properties: { city: { type: "string", description: "City to check" } },
        required: ["city"],
        additionalProperties: false,
      },
    },
  },
];

function requiredString(args: Record<string, unknown>, key: string): string {
  const value = args[key];
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`Tool argument '${key}' must be a non-empty string.`);
  }
  return value.trim();
}

export function executeAirlineTool(name: string, args: Record<string, unknown>): unknown {
  if (name === "find_flight") {
    const from = requiredString(args, "from");
    const to = requiredString(args, "to");
    const date = typeof args.date === "string" ? args.date : "date not specified";
    return {
      source: "fictional sample data",
      options: [
        { airline: "Northstar Air", from, to, date, departure: "09:15", duration: "2h 10m", price: 189 },
        { airline: "Coastline Air", from, to, date, departure: "14:40", duration: "2h 25m", price: 224 },
      ],
      bookingPerformed: false,
    };
  }

  if (name === "weather") {
    const city = requiredString(args, "city");
    return { source: "fictional sample data", city, forecast: "Partly cloudy", bookingPerformed: false };
  }

  throw new Error(`Tool is not allow-listed: ${name}`);
}
