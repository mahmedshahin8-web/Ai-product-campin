import re

with open('src/components/SettingsModal.tsx', 'r') as f:
    content = f.read()

content = content.replace("تحكم كامل في نماذج Ollama ومحرك المعالجة", "إعدادات محرك المعالجة والذكاء الاصطناعي")

pattern = r'\{/\* Connection \*/\}[\s\S]*?\{/\* Generation Parameters \*/\}'
content = re.sub(pattern, '{/* Generation Parameters */}', content)

with open('src/components/SettingsModal.tsx', 'w') as f:
    f.write(content)
