import re
with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

pattern = r"// Remove markdown code blocks if the model wrapped the JSON\s*fullResponse = fullResponse.replace\(\/.*?\.trim\(\);"
content = re.sub(pattern, "fullResponse = this.repairJSON(fullResponse);", content)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
