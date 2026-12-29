import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

export interface ContactMessage {
  name: string;
  email: string;
  company: string;
  message: string;
}

type Result = { ok: true; value: ContactMessage; bot: boolean } | { ok: false; error: string };

const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

export function validateContact(body: unknown): Result {
  if (typeof body !== "object" || body === null || Array.isArray(body)) return { ok: false, error: "Invalid request body." };
  const input = body as Record<string, unknown>;
  const read = (key: string) => (typeof input[key] === "string" ? (input[key] as string).trim() : "");
  const value = { name: read("name"), email: read("email"), company: read("company"), message: read("message") };

  if (value.name.length < 2 || value.name.length > 80) return { ok: false, error: "Name must be 2–80 characters." };
  if (value.email.length > 254 || !EMAIL.test(value.email)) return { ok: false, error: "Enter a valid email address." };
  if (value.company.length > 120) return { ok: false, error: "Company must be 120 characters or fewer." };
  if (value.message.length < 10 || value.message.length > 4000) return { ok: false, error: "Message must be 10–4000 characters." };
  return { ok: true, value, bot: read("website") !== "" };
}

/**
 * Delivers to CONTACT_WEBHOOK_URL (Slack/n8n/etc.) when set, otherwise appends to a local JSONL file.
 * Serverless filesystems are ephemeral, so on Vercel without a webhook this throws rather than lose mail.
 */
export async function deliverContact(message: ContactMessage): Promise<void> {
  const record = { ...message, receivedAt: new Date().toISOString() };
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: `Portfolio enquiry from ${message.name} <${message.email}>\n${message.company}\n${message.message}`, ...record }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return;
  }
  if (process.env.VERCEL) throw new Error("CONTACT_WEBHOOK_URL is not configured");
  const file = path.resolve(process.env.CONTACT_LOG || "data/contact-messages.jsonl");
  await mkdir(path.dirname(file), { recursive: true });
  await appendFile(file, `${JSON.stringify(record)}\n`, { mode: 0o600 });
}
