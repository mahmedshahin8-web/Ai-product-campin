import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

content = content.replace("error.message?.includes('HTTP error! status: 404')", "error.message?.includes('not found') || error.message?.includes('404')")

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)

