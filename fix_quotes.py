with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

import re

# find where it went wrong
content = re.sub(r'system \+= ".*?QUOTED\.";', 'system += "\\n\\nIMPORTANT: YOU MUST RETURN STRICTLY VALID JSON. DO NOT INCLUDE ANY MARKDOWN CODE BLOCKS OR EXTRA TEXT. ENSURE ALL STRINGS ARE PROPERLY QUOTED.";', content, flags=re.DOTALL)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
