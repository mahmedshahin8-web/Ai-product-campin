with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

pattern = """const response = await fetch(`${settings.endpoint}/api/generate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'ngrok-skip-browser-warning': 'true' },
          body: JSON.stringify({
            model: settings.model,
            prompt: prompt,
            system: system,
            images: images,
            stream: true,
            format: format,
            options: {
              temperature: settings.temperature,
              top_p: settings.topP,
              top_k: settings.topK,
              num_ctx: settings.contextWindow,
              num_predict: settings.maxTokens,
            }
          }),
          signal: controller.signal
        });"""

replacement = """const response = await fetch(`/api/proxy/ollama`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            endpoint: settings.endpoint,
            model: settings.model,
            prompt: prompt,
            system: system,
            images: images,
            format: format,
            options: {
              temperature: settings.temperature,
              top_p: settings.topP,
              top_k: settings.topK,
              num_ctx: settings.contextWindow,
              num_predict: settings.maxTokens,
            }
          }),
          signal: controller.signal
        });"""

content = content.replace(pattern, replacement)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
