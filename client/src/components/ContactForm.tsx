import { useState, type FormEvent } from "react";
import { PROFILE } from "../data/content";
import { asset } from "../lib/asset";

type State = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string; mailto?: string };

const FIELD = "mt-1 w-full rounded border border-hairline bg-stonebg px-3 py-2.5 text-base sm:text-sm";

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`Opportunity from ${data.name}`)}&body=${encodeURIComponent(data.message)}`;
    setState({ kind: "sending" });
    try {
      const res = await fetch(asset("api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        form.reset();
        setState({ kind: "sent" });
        return;
      }
      if (res.status === 400 || res.status === 429) {
        const body = (await res.json()) as { error: string };
        setState({ kind: "error", message: body.error });
        return;
      }
      throw new Error("delivery unavailable");
    } catch {
      // Static hosting or delivery outage: hand off to the visitor's mail client.
      setState({ kind: "error", message: "The form could not deliver your message.", mailto });
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" aria-label="Contact form">
      <label className="text-xs font-medium">Name
        <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={FIELD} />
      </label>
      <label className="text-xs font-medium">Work email
        <input name="email" type="email" required maxLength={254} autoComplete="email" className={FIELD} />
      </label>
      <label className="text-xs font-medium sm:col-span-2">Company (optional)
        <input name="company" maxLength={120} autoComplete="organization" className={FIELD} />
      </label>
      <label className="text-xs font-medium sm:col-span-2">Role or message
        <textarea name="message" required minLength={10} maxLength={4000} rows={4} className={FIELD} />
      </label>
      {/* Honeypot: hidden from people and assistive tech. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button type="submit" disabled={state.kind === "sending"} className="magnetic-btn rounded bg-navy px-6 py-3 text-sm font-medium text-stonebg hover:bg-terracotta-ink disabled:opacity-60" data-inspect="SEND MESSAGE">
          {state.kind === "sending" ? "Sending…" : "Send message"}
        </button>
        <p role="status" className="text-sm">
          {state.kind === "sent" && <span className="text-alpine">Message received. Thank you.</span>}
          {state.kind === "error" && (
            <span className="text-terracotta-ink">
              {state.message} {state.mailto && <a className="underline" href={state.mailto}>Send it by email instead.</a>}
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
