import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

# I will update the visionNames list and priority.
new_is_vision = """
  static isVisionModel(m: any): boolean {
      if (!m) return false;
      const families = m.details?.families || [];
      const name = m.name?.toLowerCase() || '';
      if (families.includes('clip') || families.includes('vision')) return true;
      const visionNames = ['vision', 'llava', 'qwen-vl', 'minicpm-v', 'bakllava', 'pixtral', 'paligemma', 'moondream', 'qwen3.5', 'gemma4'];
      return visionNames.some(vn => name.includes(vn));
  }
"""

content = re.sub(r'static isVisionModel\(m: any\): boolean \{[\s\S]*?\}', new_is_vision.strip(), content)

priority_logic = """
           // Priority 1: qwen3.5:latest
           const qwenLatest = visionModels.find(m => m.name.includes('qwen3.5:latest'));
           if (qwenLatest) return { model: qwenLatest.name, reason: "Auto-selected Priority 1 Vision (qwen3.5:latest)" };

           // Priority 2: qwen3.5:397b-cloud
           const qwenCloud = visionModels.find(m => m.name.includes('qwen3.5:397b-cloud'));
           if (qwenCloud) return { model: qwenCloud.name, reason: "Auto-selected Priority 2 Vision (qwen3.5:397b-cloud)" };

           // Priority 3: gemma4:31b-cloud
           const gemma = visionModels.find(m => m.name.includes('gemma4:31b'));
           if (gemma) return { model: gemma.name, reason: "Auto-selected Priority 3 Vision (gemma4:31b)" };
           
           // Priority 4: qwen vision
           const qwen = visionModels.find(m => m.name.includes('qwen'));
           if (qwen) return { model: qwen.name, reason: "Auto-selected Priority 4 Vision (qwen)" };
           
           // Priority 5: any other vision
           return { model: visionModels[0].name, reason: "Auto-selected Priority 5 Vision (fallback vision)" };
"""

# Replace the priority block in validateAndSelectModel
pattern = r'// Priority 1: gemma4:31b-cloud \(if vision\)[\s\S]*?return \{ model: visionModels\[0\]\.name, reason: "Auto-selected Priority 3 Vision \(fallback vision\)" \};'
content = re.sub(pattern, priority_logic.strip(), content)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
