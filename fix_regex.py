import re
with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

content = content.replace("replace(/^```(json)?\n/gm, '').replace(/```\n?$/gm, '')", "replace(/^```(json)?\\\\n/gm, '').replace(/```\\\\n?$/gm, '')")

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
