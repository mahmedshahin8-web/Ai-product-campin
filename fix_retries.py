import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

retry_logic = """
        if (error.name === 'AbortError' || error.message?.includes('abort') || error.message?.includes('timed out')) {
          if (signal?.aborted) {
            console.warn("[AI Orchestrator] Request aborted by user.");
            throw error;
          }
          console.warn("[AI Orchestrator] Request timed out. Retrying...");
        } else if (error.message?.includes('HTTP error! status: 404')) {
           throw new Error("الموديل غير موجود");
        } else if (error.message?.includes('Failed to fetch') || error.message?.includes('NetworkError')) {
           throw new Error("تعذر الاتصال بـ Ollama. تأكد من أن الرابط صحيح وأن الخادم يعمل.");
        }
        
        retries--;
"""

content = re.sub(r"if \(error\.name === 'AbortError'.*?retries--;", retry_logic.strip() + "\n        ", content, flags=re.DOTALL)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)

