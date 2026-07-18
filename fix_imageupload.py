import re

with open('src/components/ImageUpload.tsx', 'r') as f:
    content = f.read()

# Remove the {isLoading && <div ...> ... </div>} block
pattern = r"\{isLoading && \(\s*<div className=\"absolute inset-0 z-20 flex flex-col items-center justify-center\">.*?</div>\s*\)\}"
content = re.sub(pattern, "", content, flags=re.DOTALL)

with open('src/components/ImageUpload.tsx', 'w') as f:
    f.write(content)
