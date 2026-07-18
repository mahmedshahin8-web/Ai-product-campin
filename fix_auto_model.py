import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

pattern = r"const cacheKey = JSON\.stringify\(\{ prompt, system, imageBase64, model: settings\.model, // We will override this in Orchestrator if needed\s*format \}\);"

replacement = """
    let actualModel = settings.model;
    
    // Auto-discover models
    const bestModel = await this.selectBestModel(settings.endpoint, imageBase64 ? 'vision' : 'text');
    if (bestModel) {
       actualModel = bestModel;
    } else {
       console.warn("Could not auto-discover models, using fallback:", actualModel);
    }

    const cacheKey = JSON.stringify({ prompt, system, imageBase64, model: actualModel, format });
"""

content = re.sub(pattern, replacement.strip(), content)

content = content.replace("model: settings.model, // We will override this in Orchestrator if needed", "model: actualModel,")
content = content.replace("(Model: ${settings.model})", "(Model: ${actualModel})")

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)

