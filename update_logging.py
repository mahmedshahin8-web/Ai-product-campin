import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

log_code = """
    // Development Mode Logging
    console.log("=========================================");
    console.log("[AI Engine] Task Type:", imageBase64 ? 'vision' : 'reasoning');
    console.log("[AI Engine] Vision Required:", imageBase64 ? 'Yes' : 'No');
    console.log("[AI Engine] Request Endpoint:", settings.endpoint);
    console.log("[AI Engine] Selected Model:", actualModel);
    console.log("=========================================");
"""

content = content.replace("if (onModelSelected) onModelSelected(actualModel); else {", log_code + "\n    if (onModelSelected) onModelSelected(actualModel); else {")

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)

