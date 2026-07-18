import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

new_is_vision = """
    const isVisionModel = (m: any) => {
      const families = m.details?.families || [];
      const name = m.name.toLowerCase();
      return families.includes('clip') || families.includes('vision') || 
             name.includes('vision') || name.includes('llava') || name.includes('qwen-vl') || 
             name.includes('minicpm-v') || name.includes('bakllava') || name.includes('gemma4') || 
             name.includes('pixtral') || name.includes('paligemma') || name.includes('moondream');
    };
"""

content = re.sub(r'const isVisionModel = \(m: any\) => \{[\s\S]*?\};', new_is_vision.strip(), content)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)

