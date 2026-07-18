import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

content = content.replace('throw new Error("لا يوجد موديل Vision متاح لتحليل الصور. يرجى التأكد من تحميل موديل مثل llava أو qwen-vl.");', 'throw new Error("الموديل الحالي لا يدعم تحليل الصور. جاري اختيار موديل مناسب تلقائياً.");')

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)

