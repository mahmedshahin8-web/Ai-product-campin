import re

with open('src/components/SettingsModal.tsx', 'r') as f:
    content = f.read()

content = content.replace('Ollama Endpoint URL', 'API Endpoint URL')

pattern = r'<div>\s*<label className="flex items-center justify-between text-xs font-medium text-zinc-500 mb-1">\s*<span>Context Window \(num_ctx\)</span>[\s\S]*?</div>'

content = re.sub(pattern, '', content)

with open('src/components/SettingsModal.tsx', 'w') as f:
    f.write(content)
