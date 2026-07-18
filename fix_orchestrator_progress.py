import re

with open('src/lib/ai/orchestrator.ts', 'r') as f:
    content = f.read()

# I will replace the generic callback with specific callbacks
def replace_callback(stage_name, agent_key, code):
    pattern = r"await AIRequestManager\.generate\((.*?)\);"
    # It's tricky to replace this since there are 5 calls. We will just find them by index.
    return code

content = content.replace("stage: \"جاري التحليل...\", agent: \"Auto\", model", "stage: \"تحليل المنتج\", agent: AIAgents.BrandStrategist.name, model", 1)
content = content.replace("stage: \"جاري التحليل...\", agent: \"Auto\", model", "stage: \"تحليل الجمهور وتحديد الهوية\", agent: AIAgents.BrandStrategist.name, model", 1)
content = content.replace("stage: \"جاري التحليل...\", agent: \"Auto\", model", "stage: \"التخطيط الاستراتيجي\", agent: AIAgents.MarketingDirector.name, model", 1)
content = content.replace("stage: \"جاري التحليل...\", agent: \"Auto\", model", "stage: \"استكشاف الأفكار الإبداعية\", agent: AIAgents.CreativeDirector.name, model", 1)
content = content.replace("stage: \"جاري التحليل...\", agent: \"Auto\", model", "stage: \"الإنتاج النهائي\", agent: AIAgents.QualityControlDirector.name, model", 1)

with open('src/lib/ai/orchestrator.ts', 'w') as f:
    f.write(content)

