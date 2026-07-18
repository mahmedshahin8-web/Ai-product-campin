import re

with open('server.ts', 'r') as f:
    content = f.read()

# I will replace the fetch calls in server.ts to remove ngrok-skip-browser-warning, 
# or only add it if 'ngrok' is in endpoint.

proxy_code = """
app.post("/api/proxy/ollama", async (req, res) => {
  const { endpoint, model, prompt, system, images, format, options } = req.body;
  
  if (!endpoint) {
    return res.status(400).json({ error: "Missing endpoint" });
  }

  // Remove undefined or null options to keep payload clean
  const cleanOptions = Object.fromEntries(Object.entries(options || {}).filter(([_, v]) => v != null));

  const payload: any = {
    model,
    prompt,
    system,
    stream: true,
  };

  if (images && images.length > 0) {
    payload.images = images;
  }
  if (format) {
    payload.format = format;
  }
  if (Object.keys(cleanOptions).length > 0) {
    payload.options = cleanOptions;
  }

  console.log("=========================================");
  console.log("[Ollama Proxy] Request to:", `${endpoint}/api/generate`);
  console.log("[Ollama Proxy] Method:", "POST");
  console.log("[Ollama Proxy] Payload:", JSON.stringify({ ...payload, images: payload.images ? `[Array of ${payload.images.length} images]` : undefined }, null, 2));
  console.log("=========================================");

  const headers: Record<string, string> = {
    "Content-Type": "application/json"
  };
  
  if (endpoint.includes('ngrok')) {
    headers["ngrok-skip-browser-warning"] = "true";
  }

  try {
    const response = await fetch(`${endpoint}/api/generate`, {
      method: "POST",
      headers,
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

pattern = r'app\.post\("/api/proxy/ollama", async \(req, res\) => \{[\s\S]*?\}\);'
content = re.sub(pattern, proxy_code.strip(), content)

# update tags endpoint too
tags_code = """
app.get("/api/proxy/ollama/tags", async (req, res) => {
  const { endpoint } = req.query;
  if (!endpoint || typeof endpoint !== 'string') {
    return res.status(400).json({ error: "Missing endpoint" });
  }
  
  const headers: Record<string, string> = {};
  if (endpoint.includes('ngrok')) {
    headers["ngrok-skip-browser-warning"] = "true";
  }

  try {
    const response = await fetch(`${endpoint}/api/tags`, {
      method: "GET",
      headers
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
pattern_tags = r'app\.get\("/api/proxy/ollama/tags", async \(req, res\) => \{[\s\S]*?\}\);'
content = re.sub(pattern_tags, tags_code.strip(), content)

with open('server.ts', 'w') as f:
    f.write(content)

