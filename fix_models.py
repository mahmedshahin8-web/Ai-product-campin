import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

content = content.replace("model: 'gemini-3.1-flash-lite-image'", "model: 'gemini-3.5-flash'")

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
