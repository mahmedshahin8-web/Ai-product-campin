import re

with open('src/contexts/SettingsContext.tsx', 'r') as f:
    content = f.read()

content = content.replace("retryCount: 3,", "retryCount: 5,")

with open('src/contexts/SettingsContext.tsx', 'w') as f:
    f.write(content)
