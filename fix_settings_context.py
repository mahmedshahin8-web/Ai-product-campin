import re

with open('src/contexts/SettingsContext.tsx', 'r') as f:
    content = f.read()

content = content.replace("endpoint: 'https://improvise-attire-giblet.ngrok-free.dev'", "endpoint: ''")
content = content.replace("model: 'gemma4:31b-cloud'", "model: 'gemini-3.5-flash'")

with open('src/contexts/SettingsContext.tsx', 'w') as f:
    f.write(content)
