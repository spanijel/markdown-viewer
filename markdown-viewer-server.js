const http = require("http");
const fs = require("fs");
const path = require("path");
const host = "127.0.0.1";
const port = 8766;
const root = __dirname;
const entryFile = "markdown-viewer.html";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".pdf": "application/pdf"
};

function safePathFromUrl(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const candidate = decoded === "/" ? `/${entryFile}` : decoded;
  const normalized = path.normalize(candidate).replace(/^(\.\.[/\\])+/, "");
  const fullPath = path.join(root, normalized);
  if (!fullPath.startsWith(root)) {
    return null;
  }
  return fullPath;
}

const server = http.createServer((req, res) => {
  const fullPath = safePathFromUrl(req.url || "/");
  if (!fullPath) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.stat(fullPath, (statError, stats) => {
    if (statError || !stats.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }

    const ext = path.extname(fullPath).toLowerCase();
    const contentType = mimeTypes[ext] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": contentType });
    fs.createReadStream(fullPath).pipe(res);
  });
});

server.listen(port, host, () => {
  const url = `http://${host}:${port}/`;
  console.log(`Markdown viewer running at ${url}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    const url = `http://${host}:${port}/`;
    console.log(`Viewer already running at ${url}`);
    return;
  }

  console.error(error);
  process.exit(1);
});
