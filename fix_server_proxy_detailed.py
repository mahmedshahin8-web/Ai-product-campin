import re

with open('server.ts', 'r') as f:
    content = f.read()

proxy_code = """
app.post("/api/proxy/ollama", async (req, res) => {
  const { endpoint, model, prompt, system, images, format, options } = req.body;
  
  if (!endpoint) {
    return res.status(400).json({ error: "Missing endpoint" });
  }

  const payload = {
    model,
    prompt,
    system,
    images,
    stream: true,
    format,
    options
  };

  console.log("=========================================");
  console.log("[Ollama Proxy] Request to:", `${endpoint}/api/generate`);
  console.log("[Ollama Proxy] Method:", "POST");
  console.log("[Ollama Proxy] Payload:", JSON.stringify({ ...payload, images: images ? `[Array of ${images.length} images]` : undefined }, null, 2));
  console.log("=========================================");

  try {
    const response = await fetch(`${endpoint}/api/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      let errorText = await response.text();
      try {
         const errorJson = JSON.parse(errorText);
         if (errorJson.error) {
             errorText = errorJson.error;
         }
      } catch (e) {}
      console.error(`[Ollama Proxy] HTTP ${response.status} Error:`, errorText);
      return res.status(response.status).json({ error: `Ollama error: ${errorText || response.statusText}` });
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

# Replace existing app.post("/api/proxy/ollama" ...)
# I'll just use regex to replace from app.post("/api/proxy/ollama" to the end of that route block
pattern = r'app\.post\("/api/proxy/ollama", async \(req, res\) => \{[\s\S]*?\}\);'
content = re.sub(pattern, proxy_code.strip(), content)

with open('server.ts', 'w') as f:
    f.write(content)
