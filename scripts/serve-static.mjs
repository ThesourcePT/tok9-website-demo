import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";

const port = Number(process.argv[2] || 3000);
const root = resolve(process.argv[3] || "out");
const types = { ".css": "text/css", ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp" };

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, `http://${request.headers.host}`).pathname);
    if (pathname === "/") {
      const cookie = request.headers.cookie || "";
      const localeMatches = [...cookie.matchAll(/(?:^|;\s*)tok9_locale=(en|pt|fr|es|de|ru|zh)(?:;|$)/g)];
      const locale = localeMatches.at(-1)?.[1] || "en";
      response.writeHead(307, { location: `/${locale}/` });
      response.end();
      return;
    }
    const legacy = pathname.match(/^\/(en|pt|fr|es|de|ru|zh)\/infrastructure\/?$/);
    if (legacy) {
      response.writeHead(308, { location: `/${legacy[1]}/architecture/` });
      response.end();
      return;
    }
    const relative = normalize(pathname).replace(/^([/\\])+/, "");
    let file = join(root, relative);
    if (!file.startsWith(root)) throw new Error("invalid path");
    let info = await stat(file).catch(() => null);
    if (!info && !extname(file)) {
      file = `${file}.html`;
      info = await stat(file).catch(() => null);
    }
    if (info?.isDirectory() || pathname.endsWith("/")) file = join(file, "index.html");
    const body = await readFile(file);
    response.writeHead(200, { "content-type": `${types[extname(file)] || "application/octet-stream"}; charset=utf-8` });
    response.end(body);
  } catch {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
}).listen(port, "127.0.0.1", () => console.log(`Static demo listening on http://127.0.0.1:${port}`));
