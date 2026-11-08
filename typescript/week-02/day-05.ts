import { airlineAssistant } from "./airline-assistant.js";

const request = process.argv.slice(2).join(" ") || "Find a flight from Vancouver to Montreal next Friday and tell me the weather.";
console.log(await airlineAssistant(request));
