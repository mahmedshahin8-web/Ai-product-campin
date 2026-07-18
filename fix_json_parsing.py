import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

pattern = r"if \(fullResponse\) \{\s*this\.cache\.set\(cacheKey, fullResponse\);\s*return fullResponse;\s*\} else \{\s*throw new Error\(\"Received empty response from Ollama\"\);\s*\}"

replacement = """
        if (fullResponse) {
          if (format === 'json') {
             // Remove markdown code blocks if the model wrapped the JSON
             fullResponse = fullResponse.replace(/^```(json)?\\n/gm, '').replace(/```\\n?$/gm, '').trim();
             
             // Try to parse it to validate
             try {
                JSON.parse(fullResponse);
             } catch(e: any) {
                console.error("Invalid JSON from model, throwing error to trigger retry.", e.message);
                throw new Error("Invalid JSON returned from model: " + e.message);
             }
          }

          this.cache.set(cacheKey, fullResponse);
          return fullResponse;
        } else {
          throw new Error("Received empty response from Ollama");
        }
"""

content = re.sub(pattern, replacement.strip(), content)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
