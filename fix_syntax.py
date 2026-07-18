import re
with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

content = content.replace("model: settings.model, // We will override this in Orchestrator if needed format });", "model: settings.model, format }); // We will override this in Orchestrator if needed")
content = content.replace("model: settings.model, // We will override this in Orchestrator if needed\n            prompt: prompt,", "model: settings.model, prompt: prompt,")

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
