import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

# Change settings.timeout to Math.max(settings.timeout, 600000) (10 minutes)
content = content.replace("settings.timeout", "Math.max(settings.timeout || 0, 600000)")

# Fix the throw error at the end to be more descriptive if it was a timeout
pattern = r'if \(retries < 0\) \{\s*console\.error\("\[AI Orchestrator\] All retries exhausted\."\);\s*throw error;\s*\}'
replacement = """
        if (retries < 0) {
          console.error("[AI Orchestrator] All retries exhausted.");
          if (error.name === 'AbortError' || error.message?.includes('abort')) {
             throw new Error("Ollama request timed out after multiple retries. The model might be taking too long to respond. Try using a faster model or increasing the timeout.");
          }
          throw error;
        }
"""
content = re.sub(pattern, replacement.strip(), content)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
