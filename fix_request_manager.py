with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

content = content.replace("const timeoutId = setTimeout(() => controller.abort(), settings.timeout);", "const timeoutId = setTimeout(() => controller.abort(new Error(`Request timed out after ${settings.timeout}ms`)), settings.timeout);")

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
