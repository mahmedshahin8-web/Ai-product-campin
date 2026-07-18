import re

with open('src/lib/ai/orchestrator.ts', 'r') as f:
    content = f.read()

# Add ProgressState definition
if "export interface AIProgressState" not in content:
    content = content.replace("export interface Agent", "export interface AIProgressState { stage: string; agent: string; model: string; }\n\nexport interface Agent")

# Replace method signatures to accept onProgress
content = content.replace("static async executeProductIntelligence(settings: AISettings, imageBase64: string): Promise<ProductProfile> {", "static async executeProductIntelligence(settings: AISettings, imageBase64: string, onProgress?: (s: AIProgressState) => void): Promise<ProductProfile> {")
content = content.replace("static async executeBrandIntelligence(\n    settings: AISettings,\n    productAnalysis: ProductAnalysis,\n    answers: QuestionnaireAnswers\n  ): Promise<BrandProfile> {", "static async executeBrandIntelligence(\n    settings: AISettings,\n    productAnalysis: ProductAnalysis,\n    answers: QuestionnaireAnswers,\n    onProgress?: (s: AIProgressState) => void\n  ): Promise<BrandProfile> {")
content = content.replace("static async executeMarketingStrategy(\n    settings: AISettings,\n    productAnalysis: ProductAnalysis,\n    answers: QuestionnaireAnswers,\n    brandProfile: BrandProfile\n  ): Promise<MarketingStrategy> {", "static async executeMarketingStrategy(\n    settings: AISettings,\n    productAnalysis: ProductAnalysis,\n    answers: QuestionnaireAnswers,\n    brandProfile: BrandProfile,\n    onProgress?: (s: AIProgressState) => void\n  ): Promise<MarketingStrategy> {")
content = content.replace("static async executeCreativeExploration(\n    settings: AISettings,\n    productAnalysis: ProductAnalysis,\n    answers: QuestionnaireAnswers,\n    strategy: MarketingStrategy,\n    brandProfile: BrandProfile\n  ): Promise<CampaignIdea[]> {", "static async executeCreativeExploration(\n    settings: AISettings,\n    productAnalysis: ProductAnalysis,\n    answers: QuestionnaireAnswers,\n    strategy: MarketingStrategy,\n    brandProfile: BrandProfile,\n    onProgress?: (s: AIProgressState) => void\n  ): Promise<CampaignIdea[]> {")
content = content.replace("static async executeFinalProduction(\n    settings: AISettings,\n    productAnalysis: ProductAnalysis,\n    answers: QuestionnaireAnswers,\n    strategy: MarketingStrategy,\n    brandProfile: BrandProfile,\n    selectedIdea: CampaignIdea\n  ): Promise<FinalAssets> {", "static async executeFinalProduction(\n    settings: AISettings,\n    productAnalysis: ProductAnalysis,\n    answers: QuestionnaireAnswers,\n    strategy: MarketingStrategy,\n    brandProfile: BrandProfile,\n    selectedIdea: CampaignIdea,\n    onProgress?: (s: AIProgressState) => void\n  ): Promise<FinalAssets> {")

# Fire onProgress inside each method
def replace_log_with_progress(stage_name, agent_key, code):
    return re.sub(r'console\.log\("\[AI Orchestrator\] (.*?)"\);', f'console.log("[AI Orchestrator] \\1");\n    if(onProgress) onProgress({{ stage: "{stage_name}", agent: AIAgents.{agent_key}.name, model: "Auto" }});', code, count=1)

content = replace_log_with_progress("تحليل المنتج", "BrandStrategist", content)
content = replace_log_with_progress("تحليل الجمهور وتحديد الهوية", "BrandStrategist", content)
content = replace_log_with_progress("التخطيط الاستراتيجي", "MarketingDirector", content)
content = replace_log_with_progress("استكشاف الأفكار الإبداعية", "CreativeDirector", content)
content = replace_log_with_progress("الإنتاج النهائي", "QualityControlDirector", content)

with open('src/lib/ai/orchestrator.ts', 'w') as f:
    f.write(content)
