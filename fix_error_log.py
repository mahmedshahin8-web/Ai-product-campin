import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

content = content.replace("throw new Error(errText);", "console.error(\"[AI Engine] Response Error:\", errText);\n          throw new Error(errText);")

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
