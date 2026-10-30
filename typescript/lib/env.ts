import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

// Small .env reader so the course works without a runtime dependency.
const envPath = resolve(process.cwd(), ".env");
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, "utf8").split(/\r?\n/u)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/u);
    if (!match || match[1] === undefined || match[2] === undefined || match[2].startsWith("#")) continue;
    const value = match[2].replace(/^(['"])(.*)\1$/u, "$2");
    process.env[match[1]] ??= value;
  }
}

export function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}. Copy .env.example to .env and set it.`);
  return value;
}
