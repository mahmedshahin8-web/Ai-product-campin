import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

pattern_fetch = r"stream:\s*false,\s*format:\s*format,"
replacement_fetch = "stream: true,\n            format: format,"

content = re.sub(pattern_fetch, replacement_fetch, content)

pattern_response = r"const data = await response\.json\(\);\s*if \(data\.response\) \{\s*this\.cache\.set\(cacheKey, data\.response\);\s*return data\.response;\s*\} else \{\s*throw new Error\(\"Invalid response format from Ollama\"\);\s*\}"

replacement_response = """
        if (!response.body) {
          throw new Error("No response body returned from Ollama");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let fullResponse = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\\n');
          
          for (const line of lines) {
            if (line.trim() === '') continue;
            try {
              const parsed = JSON.parse(line);
              if (parsed.response) {
                fullResponse += parsed.response;
              }
            } catch (e) {
              // Ignore partial JSON chunks that might be split across network packets
            }
          }
        }

        if (fullResponse) {
          this.cache.set(cacheKey, fullResponse);
          return fullResponse;
        } else {
          throw new Error("Received empty response from Ollama");
        }
"""

content = re.sub(pattern_response, replacement_response.strip(), content)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)

