import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

# Add getAvailableModels
new_methods = """
  static async getAvailableModels(endpoint: string): Promise<string[]> {
    try {
      const response = await fetch(`/api/proxy/ollama/tags?endpoint=${encodeURIComponent(endpoint)}`);
      if (!response.ok) return [];
      const data = await response.json();
      return data.models?.map((m: any) => m.name) || [];
    } catch (e) {
      console.error("Failed to fetch models", e);
      return [];
    }
  }

  static async selectBestModel(endpoint: string, taskType: 'vision' | 'reasoning' | 'text' = 'text'): Promise<string | null> {
    const models = await this.getAvailableModels(endpoint);
    if (!models.length) return null;

    // Helper to find matching models
    const findModel = (keywords: string[]) => models.find(m => keywords.some(k => m.toLowerCase().includes(k.toLowerCase())));

    if (taskType === 'vision') {
      const vision = findModel(['llava', 'vision', 'bakllava', 'qwen-vl', 'minicpm-v']);
      if (vision) return vision;
    }
    
    if (taskType === 'reasoning') {
      const reasoning = findModel(['qwen', 'llama3', 'mistral', 'mixtral', 'deepseek']);
      if (reasoning) return reasoning;
    }

    // Default fast text models
    const text = findModel(['llama3.1', 'llama3', 'mistral', 'gemma', 'qwen']);
    if (text) return text;

    return models[0]; // fallback to first available
  }

  static repairJSON(jsonStr: string): string {
    let cleaned = jsonStr.replace(/^\\s*```(json)?\\n/gm, '').replace(/```\\s*$/gm, '').trim();
    const firstBrace = cleaned.indexOf('{');
    const firstBracket = cleaned.indexOf('[');
    
    let startIndex = -1;
    let isArray = false;
    
    if (firstBrace !== -1 && firstBracket !== -1) {
       startIndex = Math.min(firstBrace, firstBracket);
       isArray = startIndex === firstBracket;
    } else if (firstBrace !== -1) {
       startIndex = firstBrace;
    } else if (firstBracket !== -1) {
       startIndex = firstBracket;
       isArray = true;
    }
    
    if (startIndex !== -1) {
       const lastIndex = isArray ? cleaned.lastIndexOf(']') : cleaned.lastIndexOf('}');
       if (lastIndex !== -1 && lastIndex >= startIndex) {
           return cleaned.substring(startIndex, lastIndex + 1);
       }
    }
    return cleaned;
  }
"""

# Insert new methods after private static cache
content = content.replace("private static cache = new Map<string, string>();", "private static cache = new Map<string, string>();\n" + new_methods)

# Update JSON parsing
old_json_parse = """
          if (format === 'json') {
             // Remove markdown code blocks if the model wrapped the JSON
             fullResponse = fullResponse.replace(/^\s*```(json)?\n/gm, '').replace(/```\s*$/gm, '').trim();
             
             // Try to parse it to validate
             try {
                JSON.parse(fullResponse);
             } catch(e: any) {
                console.error("Invalid JSON from model, throwing error to trigger retry.", e.message);
                throw new Error("Invalid JSON returned from model: " + e.message);
             }
          }
"""

new_json_parse = """
          if (format === 'json') {
             fullResponse = this.repairJSON(fullResponse);
             try {
                JSON.parse(fullResponse);
             } catch(e: any) {
                console.error("Invalid JSON from model, throwing error to trigger retry.", e.message);
                throw new Error("Invalid JSON returned from model: " + e.message);
             }
          }
"""
content = re.sub(r'if \(format === \'json\'\) \{[\s\S]*?\}\s*\} catch\(e\) \{[\s\S]*?\}\s*\}', new_json_parse.strip(), content)


# Allow model override
content = content.replace("model: settings.model,", "model: settings.model, // We will override this in Orchestrator if needed\n")

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
