#!/usr/bin/env node
/**
 * Minimal local preview server for the static export in ./out.
 * Serves clean URLs (/privacy -> privacy.html) like Vercel does, on 127.0.0.1 only.
 *   node scripts/serve-out.mjs [port]
 */
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const OUT = new URL("../out/", import.meta.url).pathname;
const PORT = Number(process.argv[2] ?? 4321);
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".json": "application/json",
};

createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
  const candidates = [join(OUT, path), join(OUT, `${path}.html`), join(OUT, path, "index.html")];
  const file = candidates.find((c) => c.startsWith(OUT) && existsSync(c) && statSync(c).isFile());
  if (!file) {
    res.writeHead(404, { "content-type": TYPES[".html"] });
    res.end(existsSync(join(OUT, "404.html")) ? readFileSync(join(OUT, "404.html")) : "Not found");
    return;
  }
  res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
  res.end(readFileSync(file));
}).listen(PORT, "127.0.0.1", () => console.log(`Preview: http://127.0.0.1:${PORT}`));
