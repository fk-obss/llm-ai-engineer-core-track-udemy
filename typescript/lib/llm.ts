import { requiredEnv } from "./env.js";

export type ChatMessage = { role: "system" | "user" | "assistant"; content: string };
export type ToolCallMessage = { role: "assistant"; content: string | null; tool_calls: ProviderToolCall[] };
export type ToolResultMessage = { role: "tool"; tool_call_id: string; content: string };
export type RequestMessage = ChatMessage | ToolCallMessage | ToolResultMessage;
export type ChatOptions = { temperature?: number; maxTokens?: number; model?: string };
export type FunctionTool = {
  type: "function";
  function: { name: string; description: string; parameters: Record<string, unknown> };
};

type ProviderToolCall = { id: string; type: "function"; function: { name: string; arguments: string } };

type ChatResponse = {
  choices?: Array<{ message?: { content?: string | Array<{ type: string; text?: string }> | null; tool_calls?: ProviderToolCall[] } }>;
  error?: { message?: string };
};
type ChatChoice = NonNullable<ChatResponse["choices"]>[number];
type MessageContent = string | Array<{ type: string; text?: string }> | null | undefined;

async function requestCompletion(baseUrl: string, apiKey: string, messages: RequestMessage[], options: ChatOptions = {}, tools?: FunctionTool[]): Promise<ChatChoice> {
  const model = options.model ?? process.env.LLM_MODEL ?? "llama3.2";
  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      messages,
      ...(tools === undefined ? {} : { tools }),
      ...(options.temperature === undefined ? {} : { temperature: options.temperature }),
      ...(options.maxTokens === undefined ? {} : { max_tokens: options.maxTokens }),
    }),
  });
  const payload = (await response.json()) as ChatResponse;
  if (!response.ok) throw new Error(`LLM request failed (${response.status}): ${payload.error?.message ?? JSON.stringify(payload)}`);
  const choice = payload.choices?.[0];
  if (!choice?.message) throw new Error("The model response did not contain a message.");
  return choice;
}

function messageText(content: MessageContent): string {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) return content.map((part) => part.text ?? "").join("");
  return "";
}

/** Calls any OpenAI-compatible /chat/completions endpoint (Ollama by default). */
export async function chat(messages: ChatMessage[], options: ChatOptions = {}): Promise<string> {
  const baseUrl = (process.env.LLM_BASE_URL ?? "http://localhost:11434/v1").replace(/\/$/u, "");
  const choice = await requestCompletion(baseUrl, process.env.LLM_API_KEY ?? "ollama", messages, options);
  const content = choice.message?.content;
  const text = messageText(content);
  if (!text) throw new Error("The model response did not contain text.");
  return text;
}

/** Runs allow-listed function tools until the assistant returns a final text answer. */
export async function chatWithTools(
  messages: ChatMessage[],
  tools: FunctionTool[],
  execute: (name: string, args: Record<string, unknown>) => Promise<unknown> | unknown,
  maxToolRounds = 3,
): Promise<string> {
  const baseUrl = (process.env.LLM_BASE_URL ?? "http://localhost:11434/v1").replace(/\/$/u, "");
  const apiKey = process.env.LLM_API_KEY ?? "ollama";
  const conversation: RequestMessage[] = [...messages];
  const allowedTools = new Set(tools.map((tool) => tool.function.name));

  for (let round = 0; round <= maxToolRounds; round++) {
    const choice = await requestCompletion(baseUrl, apiKey, conversation, {}, tools);
    const assistantMessage = choice.message;
    if (!assistantMessage) throw new Error("The assistant response did not contain a message.");
    const calls = assistantMessage.tool_calls ?? [];
    if (calls.length === 0) {
      const text = messageText(assistantMessage?.content);
      if (!text) throw new Error("The assistant returned neither a tool call nor a text response.");
      return text;
    }
    if (round === maxToolRounds) throw new Error(`The assistant exceeded the ${maxToolRounds} tool-call rounds.`);

    conversation.push({ role: "assistant", content: typeof assistantMessage.content === "string" ? assistantMessage.content : null, tool_calls: calls });
    for (const call of calls) {
      if (!allowedTools.has(call.function.name)) throw new Error(`Tool is not allow-listed: ${call.function.name}`);
      let args: Record<string, unknown>;
      try {
        const parsed: unknown = JSON.parse(call.function.arguments);
        if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("Arguments must be a JSON object.");
        args = parsed as Record<string, unknown>;
      } catch (error) {
        throw new Error(`Invalid arguments for ${call.function.name}: ${error instanceof Error ? error.message : "invalid JSON"}`);
      }
      const result = await execute(call.function.name, args);
      conversation.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(result) });
    }
  }
  throw new Error("Tool call loop ended unexpectedly.");
}

export async function openAiChat(messages: ChatMessage[], options: ChatOptions = {}): Promise<string> {
  const apiKey = requiredEnv("OPENAI_API_KEY");
  const choice = await requestCompletion("https://api.openai.com/v1", apiKey, messages, { ...options, model: options.model ?? process.env.OPENAI_MODEL ?? "gpt-4o-mini" });
  const content = messageText(choice.message?.content);
  if (!content) throw new Error("OpenAI returned no text content.");
  return content;
}

export function estimateTokens(text: string): number {
  // Deliberately rough: real tokenizers are model-specific. A word is not a token.
  return Math.ceil(text.length / 4);
}
