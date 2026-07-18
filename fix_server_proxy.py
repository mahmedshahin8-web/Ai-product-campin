with open('server.ts', 'r') as f:
    content = f.read()

proxy_code = """
app.post("/api/proxy/ollama", async (req, res) => {
  const { endpoint, model, prompt, system, images, format, options } = req.body;
  
  if (!endpoint) {
    return res.status(400).json({ error: "Missing endpoint" });
  }

  try {
    const response = await fetch(`${endpoint}/api/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true"
      },
      body: JSON.stringify({
        model,
        prompt,
        system,
        images,
        stream: true,
        format,
        options
      })
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: `Ollama error: ${response.statusText}` });
    }

    if (!response.body) {
       return res.status(500).json({ error: "No response body" });
    }

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Transfer-Encoding", "chunked");

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      res.write(decoder.decode(value, { stream: true }));
    }
    res.end();
  } catch (error: any) {
    console.error("Proxy error:", error);
    res.status(500).json({ error: error.message });
  }
});
"""

# Insert before startServer()
content = content.replace("async function startServer() {", proxy_code + "\nasync function startServer() {")

with open('server.ts', 'w') as f:
    f.write(content)
