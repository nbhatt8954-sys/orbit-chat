const http = require("http");
const fs = require("fs");
const path = require("path");
const { WebSocketServer, WebSocket } = require("ws");

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, "public");
const server = http.createServer((req, res) => {
  let pathname = decodeURIComponent((req.url || "/").split("?")[0]);
  if (pathname === "/") pathname = "/index.html";
  const file = path.normalize(path.join(PUBLIC, pathname));
  if (!file.startsWith(PUBLIC)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    const ext = path.extname(file);
    const types = { ".html":"text/html; charset=utf-8", ".css":"text/css", ".js":"application/javascript",
      ".json":"application/json", ".png":"image/png", ".svg":"image/svg+xml", ".ico":"image/x-icon" };
    res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream",
      "X-Content-Type-Options":"nosniff", "Referrer-Policy":"no-referrer" });
    res.end(data);
  });
});

const wss = new WebSocketServer({ server });
const waiting = [];
const partners = new Map();
const clients = new Set();

function send(ws, obj) {
  if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(obj));
}
function removeFromQueue(ws) {
  const i = waiting.indexOf(ws);
  if (i >= 0) waiting.splice(i, 1);
}
function unpair(ws, notify = true) {
  const other = partners.get(ws);
  partners.delete(ws);
  if (other) {
    partners.delete(other);
    if (notify) send(other, { type: "partner-left" });
  }
}
function pair(ws) {
  removeFromQueue(ws);
  while (waiting.length) {
    const other = waiting.shift();
    if (other !== ws && other.readyState === WebSocket.OPEN && !partners.has(other)) {
      partners.set(ws, other); partners.set(other, ws);
      send(ws, { type: "matched" }); send(other, { type: "matched" });
      return;
    }
  }
  if (!waiting.includes(ws)) waiting.push(ws);
  send(ws, { type: "waiting" });
}
wss.on("connection", (ws) => {
  clients.add(ws);
  ws.on("message", (raw) => {
    let msg;
    try { msg = JSON.parse(raw.toString()); } catch { return; }
    if (!msg || typeof msg.type !== "string") return;
    if (msg.type === "find") { unpair(ws); pair(ws); }
    else if (msg.type === "skip") { unpair(ws); pair(ws); }
    else if (msg.type === "stop") { removeFromQueue(ws); unpair(ws); send(ws, { type: "stopped" }); }
    else if (msg.type === "chat") {
      const text = typeof msg.text === "string" ? msg.text.trim().slice(0, 1000) : "";
      const other = partners.get(ws);
      if (text && other) send(other, { type: "chat", text });
    } else if (msg.type === "typing") {
      const other = partners.get(ws);
      if (other) send(other, { type: "typing", value: !!msg.value });
    }
  });
  ws.on("close", () => { clients.delete(ws); removeFromQueue(ws); unpair(ws); });
  ws.on("error", () => { removeFromQueue(ws); unpair(ws); });
});
server.listen(PORT, "0.0.0.0", () => console.log(`Orbit listening on ${PORT}`));