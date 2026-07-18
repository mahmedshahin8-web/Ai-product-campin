import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

# Only keep known vision model names and check for clip in families.
new_is_vision = """
    const isVisionModel = (m: any) => {
      const families = m.details?.families || [];
      const name = m.name.toLowerCase();
      // True if it has the clip/vision family
      if (families.includes('clip') || families.includes('vision')) return true;
      // Or if its name implies it's a known vision architecture
      const visionNames = ['vision', 'llava', 'qwen-vl', 'minicpm-v', 'bakllava', 'pixtral', 'paligemma', 'moondream'];
      return visionNames.some(vn => name.includes(vn));
    };
"""

content = re.sub(r'const isVisionModel = \(m: any\) => \{[\s\S]*?\};', new_is_vision.strip(), content)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)

