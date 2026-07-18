import re

with open('server.ts', 'r') as f:
    content = f.read()

proxy_tags_code = """
app.get("/api/proxy/ollama/tags", async (req, res) => {
  const { endpoint } = req.query;
  if (!endpoint || typeof endpoint !== 'string') {
    return res.status(400).json({ error: "Missing endpoint" });
  }
  try {
    const response = await fetch(`${endpoint}/api/tags`, {
      method: "GET",
      headers: {
        "ngrok-skip-browser-warning": "true"
      }
    });
    if (!response.ok) {
      return res.status(response.status).json({ error: `Ollama error: ${response.statusText}` });
    }
    const data = await response.json();
    res.json(data);
  } catch (error: any) {
    console.error("Proxy tags error:", error);
    res.status(500).json({ error: error.message });
  }
});
"""

# Insert before startServer()
if "/api/proxy/ollama/tags" not in content:
    content = content.replace("async function startServer() {", proxy_tags_code + "\nasync function startServer() {")

with open('server.ts', 'w') as f:
    f.write(content)
