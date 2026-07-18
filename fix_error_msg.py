import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

pattern = r"if \(retries < 0\) \{\s*console\.error\(\"\[AI Orchestrator\] All retries exhausted\.\"\);\s*if \(error\.name === 'AbortError' \|\| error\.message\?\.includes\('abort'\)\) \{\s*throw new Error\(\"Ollama request timed out after multiple retries\. The model might be taking too long to respond\. Try using a faster model or increasing the timeout\.\"\);\s*\}\s*throw error;\s*\}"

replacement = """
        if (retries < 0) {
          console.error("[AI Orchestrator] All retries exhausted.");
          if (error.name === 'AbortError' || error.message?.includes('abort')) {
             throw new Error("Ollama request timed out after multiple retries. The model might be taking too long to respond. Try using a faster model or increasing the timeout.");
          }
          throw new Error(`Ollama request failed after multiple retries: ${error.message || 'Unknown error'}`);
        }
"""
content = re.sub(pattern, replacement.strip(), content)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
