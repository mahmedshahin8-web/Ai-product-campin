import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

# Update logging to match the prompt requirements
log_replacement = """
    const taskType = imageBase64 ? 'vision' : 'reasoning';
    // Auto-discover models
    const bestModel = await this.selectBestModel(settings.endpoint, taskType);
    let reason = "Fallback to user settings";
    if (bestModel) {
       actualModel = bestModel;
       reason = `Auto-selected based on task capability (${taskType})`;
    }

    // Development Mode Logging
    console.log("=========================================");
    console.log("[AI Engine] Task Type:", taskType);
    console.log("[AI Engine] Vision Required:", imageBase64 ? 'Yes' : 'No');
    console.log("[AI Engine] Request Endpoint:", settings.endpoint);
    console.log("[AI Engine] Selected Model:", actualModel);
    console.log("[AI Engine] Reason for Model Selection:", reason);
    console.log("=========================================");
"""

pattern = r"const bestModel = await this\.selectBestModel\(settings\.endpoint, imageBase64 \? 'vision' : 'reasoning'\);\s*if \(bestModel\) \{\s*actualModel = bestModel;\s*\}\s*// Development Mode Logging\s*console\.log\(\"=========================================\"\);\s*console\.log\(\"\[AI Engine\] Task Type:\", imageBase64 \? 'vision' : 'reasoning'\);\s*console\.log\(\"\[AI Engine\] Vision Required:\", imageBase64 \? 'Yes' : 'No'\);\s*console\.log\(\"\[AI Engine\] Request Endpoint:\", settings\.endpoint\);\s*console\.log\(\"\[AI Engine\] Selected Model:\", actualModel\);\s*console\.log\(\"=========================================\"\);"

content = re.sub(pattern, log_replacement.strip(), content)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)
