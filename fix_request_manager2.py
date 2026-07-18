import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

# Replace the AbortError handling
pattern = r"if \(error\.name === 'AbortError'\) \{\s*console\.warn\(\"\[AI Orchestrator\] Request aborted or timed out\.\"\);\s*throw error;\s*\}"

replacement = """
        if (error.name === 'AbortError' || error.message.includes('abort')) {
          if (signal?.aborted) {
            console.warn("[AI Orchestrator] Request aborted by user.");
            throw error;
          }
          console.warn("[AI Orchestrator] Request timed out. Retrying...");
          // Fall through to retry logic
        }
"""

content = re.sub(pattern, replacement.strip(), content)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
