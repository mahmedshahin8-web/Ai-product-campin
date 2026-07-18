import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

# Replace getAvailableModels and selectBestModel
new_methods = """
  static async getAvailableModels(endpoint: string): Promise<any[]> {
    try {
      const response = await fetch(`/api/proxy/ollama/tags?endpoint=${encodeURIComponent(endpoint)}`);
      if (!response.ok) return [];
      const data = await response.json();
      return data.models || [];
    } catch (e) {
      console.error("Failed to fetch models", e);
      return [];
    }
  }

  static isVisionModel(m: any): boolean {
      if (!m) return false;
      const families = m.details?.families || [];
      const name = m.name?.toLowerCase() || '';
      if (families.includes('clip') || families.includes('vision')) return true;
      const visionNames = ['vision', 'llava', 'qwen-vl', 'minicpm-v', 'bakllava', 'pixtral', 'paligemma', 'moondream'];
      return visionNames.some(vn => name.includes(vn));
  }

  static async validateAndSelectModel(endpoint: string, currentModelName: string, taskType: 'vision' | 'reasoning' | 'text' = 'text'): Promise<{ model: string, reason: string }> {
    const models = await this.getAvailableModels(endpoint);
    if (!models.length) return { model: currentModelName, reason: "No models found from tags API" };

    const currentModel = models.find(m => m.name === currentModelName);
    
    if (taskType === 'vision') {
       const isCurrentVision = this.isVisionModel(currentModel);
       if (!isCurrentVision) {
           console.warn("الموديل الحالي لا يدعم تحليل الصور. جاري اختيار موديل مناسب تلقائياً.");
           // Find best vision model
           const visionModels = models.filter(m => this.isVisionModel(m));
           if (visionModels.length === 0) {
               throw new Error("لا يوجد أي موديل Vision مثبت لتحليل الصور.");
           }
           
           // Priority 1: gemma4:31b-cloud (if vision)
           const gemma = visionModels.find(m => m.name.includes('gemma4:31b'));
           if (gemma) return { model: gemma.name, reason: "Auto-selected Priority 1 Vision (gemma)" };
           
           // Priority 2: qwen vision
           const qwen = visionModels.find(m => m.name.includes('qwen'));
           if (qwen) return { model: qwen.name, reason: "Auto-selected Priority 2 Vision (qwen)" };
           
           // Priority 3: any other vision
           return { model: visionModels[0].name, reason: "Auto-selected Priority 3 Vision (fallback vision)" };
       }
       return { model: currentModelName, reason: "Current model supports vision" };
    }
    
    // For reasoning, if current model is not strong enough, we can switch, or just use the current model.
    // The user said: "For tasks like... Use the strongest available reasoning model."
    if (taskType === 'reasoning') {
       // Let's just prefer qwen, llama3, mistral, mixtral, deepseek over simple text models
       const isReasoning = currentModelName.toLowerCase().match(/qwen|llama3|mistral|mixtral|deepseek/);
       if (!isReasoning) {
           const reasoningModels = models.filter(m => m.name.toLowerCase().match(/qwen|llama3|mistral|mixtral|deepseek/));
           if (reasoningModels.length > 0) {
               return { model: reasoningModels[0].name, reason: "Auto-selected Reasoning model" };
           }
       }
       return { model: currentModelName, reason: "Current model is fine for reasoning" };
    }

    return { model: currentModelName, reason: "Current model kept for text task" };
  }
"""

content = re.sub(r'static async getAvailableModels.*?static repairJSON', new_methods.strip() + '\n\n  static repairJSON', content, flags=re.DOTALL)

# Now update the generate method to use validateAndSelectModel
generate_logic = """
    let actualModel = settings.model;
    const taskType = imageBase64 ? 'vision' : 'reasoning';
    let reason = "Fallback to user settings";

    try {
        const result = await this.validateAndSelectModel(settings.endpoint, settings.model, taskType);
        actualModel = result.model;
        reason = result.reason;
    } catch(err: any) {
        throw err; // Re-throw the explicit errors (like NO vision model)
    }

    // Development Mode Logging
    console.log("=========================================");
    console.log("[AI Engine] Task Type:", taskType);
    console.log("[AI Engine] Vision Required:", imageBase64 ? 'Yes' : 'No');
    console.log("[AI Engine] Request Endpoint:", settings.endpoint);
    console.log("[AI Engine] Original Model:", settings.model);
    console.log("[AI Engine] Replacement Model:", actualModel);
    console.log("[AI Engine] Reason for Model Selection:", reason);
    console.log("=========================================");

    if (onModelSelected) onModelSelected(actualModel);
"""

pattern2 = r'let actualModel = settings\.model;.*?if \(onModelSelected\) onModelSelected\(actualModel\);\s*else\s*\{\s*console\.warn\("Could not auto-discover models, using fallback:", actualModel\);\s*\}'
content = re.sub(pattern2, generate_logic.strip(), content, flags=re.DOTALL)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
