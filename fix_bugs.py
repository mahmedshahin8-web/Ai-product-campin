import re

with open('server.ts', 'r') as f:
    content = f.read()

proxy_fetch_code = """
  const controller = new AbortController();
  req.on('close', () => {
    controller.abort();
  });

  try {
    const response = await fetch(`${endpoint}/api/generate`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal as any
    });
"""

content = content.replace("""  try {
    const response = await fetch(`${endpoint}/api/generate`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    });""", proxy_fetch_code.strip())

with open('server.ts', 'w') as f:
    f.write(content)

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content2 = f.read()

read_loop = """
        const reader = response.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let fullResponse = '';
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\\n');
          buffer = lines.pop() || '';
          
          for (const line of lines) {
            if (line.trim() === '') continue;
            try {
              const parsed = JSON.parse(line);
              if (parsed.response) {
                fullResponse += parsed.response;
              }
            } catch (e) {
              // Ignore partial JSON chunks
            }
          }
        }
        
        if (buffer.trim() !== '') {
            try {
              const parsed = JSON.parse(buffer);
              if (parsed.response) {
                fullResponse += parsed.response;
              }
            } catch (e) {}
        }

        if (fullResponse)
"""

pattern = r'const reader = response\.body\.getReader\(\);[\s\S]*?if \(fullResponse\) \{'
content2 = re.sub(pattern, read_loop.strip() + ' {', content2)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content2)

