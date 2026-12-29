import express, { type ErrorRequestHandler, type Request, type Response } from "express";
import { EDUCATION, METRICS, PROFILE, ROLES, CASE_STUDIES } from "../client/src/data/content";
import { deliverContact, validateContact } from "./contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = Number(process.env.CONTACT_RATE_LIMIT) || 5;

const CSP =
  "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self' data:; script-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'";

export function createApi() {
  const app = express();
  app.disable("x-powered-by");
  // Behind a reverse proxy, req.ip is the proxy unless told otherwise.
  if (process.env.VERCEL || process.env.TRUST_PROXY) app.set("trust proxy", 1);

  app.use((_req, res, next) => {
    res.set({
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    });
    // Production only: the Vite dev server needs inline scripts.
    if (process.env.NODE_ENV === "production") res.set("Content-Security-Policy", CSP);
    next();
  });

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", engineer: PROFILE.name, uptimeSeconds: Math.floor(process.uptime()) });
  });

  app.get("/api/profile", (_req, res) => {
    res.json({ ...PROFILE, metrics: METRICS.map(({ value, label }) => ({ value, label })), experience: ROLES, education: EDUCATION, projects: CASE_STUDIES.map((c) => c.title) });
  });

  const hits = new Map<string, number[]>();
  app.post("/api/contact", express.json({ limit: "16kb" }), async (req: Request, res: Response) => {
    if (!req.is("application/json")) return void res.status(415).json({ error: "Send JSON." });

    const now = Date.now();
    for (const [ip, times] of hits) if (times.every((t) => now - t > WINDOW_MS)) hits.delete(ip);
    const key = req.ip ?? "unknown";
    const recent = (hits.get(key) ?? []).filter((t) => now - t <= WINDOW_MS);
    if (recent.length >= MAX_PER_WINDOW) return void res.status(429).json({ error: "Too many messages. Try again later, or email directly." });

    const result = validateContact(req.body);
    if (!result.ok) return void res.status(400).json({ error: result.error });
    hits.set(key, [...recent, now]);

    try {
      if (!result.bot) await deliverContact(result.value);
      res.status(202).json({ status: "received" });
    } catch (error) {
      console.error("Contact delivery failed:", error instanceof Error ? error.message : error);
      res.status(503).json({ error: "Delivery is unavailable. Please email directly." });
    }
  });

  app.use("/api", (_req, res) => void res.status(404).json({ error: "Not found." }));

  const onError: ErrorRequestHandler = (error, _req, res, _next) => {
    const status = typeof error?.status === "number" ? error.status : 500;
    res.status(status).json({ error: status === 413 ? "Message is too large." : status < 500 ? "Invalid request." : "Server error." });
  };
  app.use(onError);
  return app;
}
