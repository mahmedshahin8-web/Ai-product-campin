import re

with open('src/lib/ai/orchestrator.ts', 'r') as f:
    content = f.read()

# Replace all AIRequestManager.generate calls to pass the callback
pattern = r"await AIRequestManager\.generate\((.*?)\);"

def replacement(match):
    args = match.group(1)
    return f"await AIRequestManager.generate({args}, undefined, (model) => {{ if(onProgress) onProgress({{ stage: \"جاري التحليل...\", agent: \"Auto\", model }}); }});"

content = re.sub(pattern, replacement, content)

with open('src/lib/ai/orchestrator.ts', 'w') as f:
    f.write(content)
