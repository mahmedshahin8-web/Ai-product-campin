import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

pattern = r"const cacheKey = JSON\.stringify\(\{ prompt, system, imageBase64, model: settings\.model, format \}\);"
replacement = """
    if (format === 'json') {
      system += "\\n\\nIMPORTANT: YOU MUST RETURN STRICTLY VALID JSON. DO NOT INCLUDE ANY MARKDOWN CODE BLOCKS OR EXTRA TEXT. ENSURE ALL STRINGS ARE PROPERLY QUOTED.";
    }
    const cacheKey = JSON.stringify({ prompt, system, imageBase64, model: settings.model, format });
"""

content = re.sub(pattern, replacement.strip(), content)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
