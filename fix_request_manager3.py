import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

pattern = r"if \(error\.name === 'AbortError' \|\| error\.message\.includes\('abort'\)\) \{"
replacement = "if (error.name === 'AbortError' || error.message?.includes('abort') || error.message?.includes('timed out')) {"

content = re.sub(pattern, replacement, content)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
