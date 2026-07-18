import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

content = content.replace(
    "headers: { 'Content-Type': 'application/json' },",
    "headers: { 'Content-Type': 'application/json', 'ngrok-skip-browser-warning': 'true' },"
)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
