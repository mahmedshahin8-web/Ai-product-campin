import re

with open('server.ts', 'r') as f:
    content = f.read()

proxy_log_replace = """
  const headers: Record<string, string> = {
    "Content-Type": "application/json"
  };
  
  // Only add ngrok header if endpoint is actually ngrok
  if (endpoint.includes('ngrok')) {
    headers["ngrok-skip-browser-warning"] = "true";
  }

  console.log("=========================================");
  console.log("[Ollama Proxy] Request to:", `${endpoint}/api/generate`);
  console.log("[Ollama Proxy] Method:", "POST");
  console.log("[Ollama Proxy] Headers:", JSON.stringify(headers, null, 2));
  console.log("[Ollama Proxy] Payload:", JSON.stringify({ ...payload, images: payload.images ? `[Array of ${payload.images.length} images]` : undefined }, null, 2));
  console.log("=========================================");
"""

pattern = r'console\.log\("========================================="\);\s*console\.log\("\[Ollama Proxy\] Request to:", `\$\{endpoint\}/api/generate`\);\s*console\.log\("\[Ollama Proxy\] Method:", "POST"\);\s*console\.log\("\[Ollama Proxy\] Payload:", JSON\.stringify\(\{ \.\.\.payload, images: payload\.images \? `\[Array of \$\{payload\.images\.length\} images\]` : undefined \}, null, 2\)\);\s*console\.log\("========================================="\);\s*const headers: Record<string, string> = \{\s*"Content-Type": "application/json"\s*\};\s*// Only add ngrok header if endpoint is actually ngrok\s*if \(endpoint\.includes\(\'ngrok\'\)\) \{\s*headers\["ngrok-skip-browser-warning"\] = "true";\s*\}'

content = re.sub(pattern, proxy_log_replace.strip(), content)

with open('server.ts', 'w') as f:
    f.write(content)
