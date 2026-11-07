import { chatWithTools } from "../lib/llm.js";
import { airlineTools, executeAirlineTool } from "./airline-tools.js";

export async function airlineAssistant(request: string): Promise<string> {
  return chatWithTools(
    [
      {
        role: "system",
        content: "You are an airline trip assistant. Use the provided search tools when helpful. The tools return fictional sample data. Never claim that a flight is booked or purchased.",
      },
      { role: "user", content: request },
    ],
    airlineTools,
    executeAirlineTool,
  );
}
