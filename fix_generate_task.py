import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

content = content.replace("const bestModel = await this.selectBestModel(settings.endpoint, imageBase64 ? 'vision' : 'text');", "const bestModel = await this.selectBestModel(settings.endpoint, imageBase64 ? 'vision' : 'reasoning');")

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
