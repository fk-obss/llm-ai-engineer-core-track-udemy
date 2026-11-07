import { airlineAssistant } from "./airline-assistant.js";

const request = process.argv.slice(2).join(" ") || "Find a flight from Vancouver to Toronto next Friday.";
console.log(await airlineAssistant(request));
