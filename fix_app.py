import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

content = content.replace("تأكد من تشغيل خادم Ollama وتوفر النموذج المطلوب.", "تأكد من إعداد المفاتيح الخاصة بالذكاء الاصطناعي بشكل صحيح.")

with open('src/App.tsx', 'w') as f:
    f.write(content)
