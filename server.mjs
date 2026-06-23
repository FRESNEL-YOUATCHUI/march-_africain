import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
const root = process.cwd();
const types = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".svg":"image/svg+xml", ".json":"application/json" };
const port = Number(process.env.PORT || 3000);

createServer(async (req, res) => {
  const pathname = decodeURIComponent((req.url || "/").split("?")[0]);
  const relative = pathname === "/" ? "index.html" : pathname.replace(/^\//, "");
  const file = normalize(join(root, relative));
  if (!file.startsWith(normalize(root))) { res.writeHead(403); return res.end("Forbidden"); }
  try {
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(body);
  } catch {
    try { res.writeHead(200, { "Content-Type": types[".html"] }); res.end(await readFile(join(root, "index.html"))); }
    catch { res.writeHead(404); res.end("Not found"); }
  }
}).listen(port, () => console.log(`Marché Afrique disponible sur http://localhost:${port}`));
