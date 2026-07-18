import re

with open('src/components/SettingsModal.tsx', 'r') as f:
    content = f.read()

pattern = r'<div>\s*<label className="block text-xs font-medium text-zinc-500 mb-1">Model Name</label>[\s\S]*?</div>'
content = re.sub(pattern, '', content)

pattern2 = r'<div>\s*<label className="block text-xs font-medium text-zinc-500 mb-1">API Endpoint URL</label>[\s\S]*?</div>'
content = re.sub(pattern2, '', content)

with open('src/components/SettingsModal.tsx', 'w') as f:
    f.write(content)
