import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createApi } from "./app";

const PORT = Number(process.env.PORT) || 3000;
const app = createApi();

if (process.env.NODE_ENV === "production") {
  const clientDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../client");
  app.use(express.static(clientDir));
  app.get("*", (_req, res) => {
    // Single page plus static files: anything unmatched is a real 404.
    res.status(404).sendFile(path.join(clientDir, "404.html"));
  });
} else {
  const { createServer } = await import("vite");
  const vite = await createServer({ server: { middlewareMode: true } });
  app.use(vite.middlewares);
}

app.listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`));
