import { AISettings } from '../../contexts/SettingsContext';

export class AIRequestManager {
  private static cache = new Map<string, string>();

  static async validateAndSelectModel(currentModelName: string, taskType: 'vision' | 'reasoning' | 'text' = 'text'): Promise<{ model: string, reason: string }> {
    // Basic mapping or just pass-through for Gemini
    if (taskType === 'vision') {
        return { model: 'gemini-3.5-flash', reason: 'Auto-selected for vision task' };
    }
    if (taskType === 'reasoning') {
        return { model: 'gemini-3.1-pro-preview', reason: 'Auto-selected for reasoning task' };
    }
    return { model: 'gemini-3.5-flash', reason: 'Default model for text' };
  }

  static repairJSON(jsonStr: string): string {
    let cleaned = jsonStr.replace(/^\s*```(json)?\n/gm, '').replace(/```\s*$/gm, '').trim();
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

  static async generate(
    settings: AISettings,
    prompt: string,
    system: string,
    imageBase64?: string,
    format?: 'json',
    signal?: AbortSignal,
    onModelSelected?: (model: string) => void
  ): Promise<string> {
    if (format === 'json') {
      system += "\n\nIMPORTANT: YOU MUST RETURN STRICTLY VALID JSON. DO NOT INCLUDE ANY MARKDOWN CODE BLOCKS OR EXTRA TEXT. ENSURE ALL STRINGS ARE PROPERLY QUOTED.";
    }

    const taskType = imageBase64 ? 'vision' : 'reasoning';
    const { model: actualModel, reason } = await this.validateAndSelectModel(settings.model, taskType);

    // Development Mode Logging
    console.log("=========================================");
    console.log("[AI Engine] Task Type:", taskType);
    console.log("[AI Engine] Vision Required:", imageBase64 ? 'Yes' : 'No');
    console.log("[AI Engine] Request Endpoint: Gemini API");
    console.log("[AI Engine] Original Model:", settings.model);
    console.log("[AI Engine] Replacement Model:", actualModel);
    console.log("[AI Engine] Reason for Model Selection:", reason);
    console.log("=========================================");

    if (onModelSelected) onModelSelected(actualModel);

    const cacheKey = JSON.stringify({ prompt, system, imageBase64, model: actualModel, format });
    
    if (this.cache.has(cacheKey)) {
      console.log("[AI Orchestrator] Cache hit for request.");
      return this.cache.get(cacheKey)!;
    }

    let retries = settings.retryCount;

    while (retries >= 0) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(new Error(`Request timed out after ${Math.max(settings.timeout || 0, 600000)}ms`)), Math.max(settings.timeout || 0, 600000));
        
        if (signal) {
          signal.addEventListener('abort', () => controller.abort());
        }

        console.log(`[AI Orchestrator] Sending request to Gemini (Model: ${actualModel})`);
        
        const response = await fetch(`/api/gemini/generate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: actualModel,
            prompt: prompt,
            system: system,
            imageBase64: imageBase64,
            format: format,
            options: {
              temperature: settings.temperature,
              top_p: settings.topP,
              top_k: settings.topK,
              num_predict: settings.maxTokens,
            }
          }),
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          let errText = `HTTP error! status: ${response.status}`;
          try {
             const errJson = await response.json();
             if (errJson.error) errText = errJson.error;
          } catch(e) {}
          throw new Error(errText);
        }

        const data = await response.json();
        let fullResponse = data.response;

        if (fullResponse) {
          if (format === 'json') {
             fullResponse = this.repairJSON(fullResponse);
             try {
                JSON.parse(fullResponse);
             } catch(e: any) {
                console.error("Invalid JSON from model, throwing error to trigger retry.", e.message);
                throw new Error("Invalid JSON returned from model: " + e.message);
             }
          }

          this.cache.set(cacheKey, fullResponse);
          return fullResponse;
        } else {
          throw new Error("Received empty response from Gemini");
        }
      } catch (error: any) {
        if (error.name === 'AbortError' || error.message?.includes('abort') || error.message?.includes('timed out')) {
          if (signal?.aborted) {
            console.warn("[AI Orchestrator] Request aborted by user.");
            throw error;
          }
          console.warn("[AI Orchestrator] Request timed out. Retrying...");
        } else if (error.message?.includes('Failed to fetch') || error.message?.includes('NetworkError')) {
           throw new Error("تعذر الاتصال بالخادم. تأكد من أن الرابط صحيح وأن الخادم يعمل.");
        }
        
        retries--;
        console.warn(`[AI Orchestrator] Request failed. Retries left: ${retries}. Error: ${error.message}`);
        
        if (retries < 0) {
          console.error("[AI Orchestrator] All retries exhausted.");
          throw new Error(`AI request failed after multiple retries: ${error.message || 'Unknown error'}`);
        }
        
        // Wait before retrying
        await new Promise(res => setTimeout(res, 1000 * (settings.retryCount - retries)));
      }
    }
    
    throw new Error("Failed to generate AI response.");
  }

  static clearCache() {
    this.cache.clear();
  }
}
