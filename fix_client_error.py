import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

error_logic = """
        if (!response.ok) {
          let errText = `HTTP error! status: ${response.status}`;
          try {
             const errJson = await response.json();
             if (errJson.error) {
                errText = errJson.error;
             }
          } catch(e) {}
          throw new Error(errText);
        }
"""

content = re.sub(r'if \(!response\.ok\) \{\s*throw new Error\(`HTTP error! status: \$\{response\.status\}`\);\s*\}', error_logic.strip(), content)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)

