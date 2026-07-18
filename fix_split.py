with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()
content = content.replace("const lines = chunk.split('\\n');", "const lines = chunk.split('\\n');")
content = content.replace("const lines = chunk.split('\\n');\n", "const lines = chunk.split('\\n');\n")
content = content.replace("const lines = chunk.split('\n');", "const lines = chunk.split('\\n');")
with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
