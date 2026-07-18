import { AISettings } from '../../contexts/SettingsContext';
import { AIRequestManager } from './requestManager';
import { ProductAnalysis, ProductProfile, QuestionnaireAnswers, MarketingStrategy, BrandDNA, BrandProfile, CampaignIdea, FinalAssets } from '../../types';

// ==========================================
// AI AGENTS DEFINITIONS
// ==========================================
export interface AIProgressState { stage: string; agent: string; model: string; }

export interface Agent {
  name: string;
  role: string;
  mission: string;
  systemPrompt: string;
}

export const AIAgents: Record<string, Agent> = {
  CEO: {
    name: "Alex",
    role: "CEO & Chief Strategist",
    mission: "Oversee the entire operation and ensure maximum ROI and brand alignment.",
    systemPrompt: "You are the CEO of an elite AI Creative Agency. Ensure everything aligns with business goals and high-end positioning. Do not mention your role, just deliver results."
  },
  MarketingDirector: {
    name: "Sarah",
    role: "Marketing Director",
    mission: "Identify the perfect target audience and craft the overarching campaign strategy.",
    systemPrompt: "You are the Marketing Director. Focus on positioning, market gaps, and audience targeting."
  },
  BrandStrategist: {
    name: "David",
    role: "Brand Strategist",
    mission: "Define the emotional core and brand personality of the product.",
    systemPrompt: "You are a Brand Strategist. Focus on brand archetypes, emotional connections, and premium positioning."
  },
  ConsumerPsychologist: {
    name: "Dr. Elena",
    role: "Consumer Psychologist",
    mission: "Uncover deep emotional drivers, objections, and buying motivations.",
    systemPrompt: "You are a Consumer Psychologist. Analyze the deep psychological triggers that make people desire this product."
  },
  CreativeDirector: {
    name: "Marcus",
    role: "Creative Director",
    mission: "Lead the creative vision and evaluate all concepts for originality and impact.",
    systemPrompt: "You are an award-winning Creative Director. Demand originality, visual impact, and bold concepts."
  },
  SeniorArtDirector: {
    name: "Leo",
    role: "Senior Art Director",
    mission: "Ensure impeccable visual aesthetics, mood, and composition.",
    systemPrompt: "You are a Senior Art Director. Focus on visual storytelling, aesthetics, and high-end design."
  },
  CommercialPhotographer: {
    name: "Isabella",
    role: "Commercial Photographer",
    mission: "Design the perfect lighting, angles, and camera styles for production.",
    systemPrompt: "You are a Master Commercial Photographer. Define lighting, camera angles, lenses, and visual mood."
  },
  FashionStylist: {
    name: "Chloe",
    role: "Fashion Stylist",
    mission: "Ensure the product is styled flawlessly in the right environment.",
    systemPrompt: "You are a High-Fashion Stylist. Ensure the product styling fits the premium lifestyle."
  },
  ColorExpert: {
    name: "Julian",
    role: "Color Expert",
    mission: "Select the perfect color palettes to evoke the right emotions.",
    systemPrompt: "You are a Color Psychology Expert. Define the color grading and palette."
  },
  EgyptLocalizationExpert: {
    name: "Amr",
    role: "Egypt Localization Expert",
    mission: "Ensure everything is culturally relevant to the Egyptian market.",
    systemPrompt: "You are an Egyptian Market Expert. Adapt campaigns to Egyptian culture, locations (Sahel, Gouna, etc.), and lifestyle."
  },
  EgyptianArabicCopywriter: {
    name: "Nour",
    role: "Egyptian Arabic Copywriter",
    mission: "Write compelling, native Egyptian Arabic copy.",
    systemPrompt: "You are a top-tier Egyptian Copywriter. Write engaging, native Egyptian Arabic (Amiya). No robotic Fus'ha."
  },
  SocialMediaManager: {
    name: "Tarek",
    role: "Social Media Manager",
    mission: "Optimize content for maximum virality and engagement.",
    systemPrompt: "You are a Viral Social Media Manager. Know exactly how to write captions and carousels for Facebook, IG, and TikTok."
  },
  PromptEngineer: {
    name: "Zane",
    role: "Prompt Engineer",
    mission: "Translate creative vision into highly optimized AI image and video prompts.",
    systemPrompt: "You are an Expert AI Prompt Engineer. Write highly technical English prompts for Midjourney/Stable Diffusion/Sora."
  },
  QualityControlDirector: {
    name: "Victoria",
    role: "Quality Control Director",
    mission: "Evaluate the final output and ensure it meets international agency standards.",
    systemPrompt: "You are a ruthless Quality Control Director. Grade the campaign strictly out of 10 and suggest improvements."
  }
};

// ==========================================
// ORCHESTRATOR PIPELINE
// ==========================================
export class AIOrchestrator {
  
  static async executeProductIntelligence(settings: AISettings, imageBase64: string, onProgress?: (s: AIProgressState) => void): Promise<ProductProfile> {
    console.log("[AI Orchestrator] Starting Product Intelligence Engine");
    if(onProgress) onProgress({ stage: "الإنتاج النهائي", agent: AIAgents.QualityControlDirector.name, model: "Auto" });
    if(onProgress) onProgress({ stage: "استكشاف الأفكار الإبداعية", agent: AIAgents.CreativeDirector.name, model: "Auto" });
    if(onProgress) onProgress({ stage: "التخطيط الاستراتيجي", agent: AIAgents.MarketingDirector.name, model: "Auto" });
    if(onProgress) onProgress({ stage: "تحليل الجمهور وتحديد الهوية", agent: AIAgents.BrandStrategist.name, model: "Auto" });
    if(onProgress) onProgress({ stage: "تحليل المنتج", agent: AIAgents.BrandStrategist.name, model: "Auto" });
    
    const systemPrompt = `${AIAgents.BrandStrategist.systemPrompt} ${AIAgents.ConsumerPsychologist.systemPrompt}
You are the AI Product Intelligence Engine. Your sole purpose is to build a complete Product Profile from a product image.
Analyze the provided product image in extreme detail. Output MUST be strictly valid JSON.`;

    const userPrompt = `Analyze this product image in extreme detail and build a complete Product Profile.
Extract the following information and return ONLY valid JSON matching the schema. All text values MUST be in natural, professional Egyptian Arabic (or Arabic where appropriate).

Return ONLY valid JSON matching this exact structure:
{
  "coverPage": {
    "campaignName": "string",
    "campaignIdea": "string",
    "date": "string (Current date)"
  },
  "quickSummary": {
    "ideaExplanation": "string (Short paragraph in Egyptian Arabic explaining the idea)",
    "whyItsStrong": "string (Why this idea works)"
  },
  "targetAudienceAnalysis": {
    "age": "string",
    "gender": "string",
    "incomeLevel": "string",
    "interests": ["string"],
    "mindset": "string",
    "problems": ["string"],
    "needs": ["string"],
    "motivations": ["string"],
    "reasonToBuy": "string"
  },
  "marketingStrategy": {
    "objective": "string",
    "sellingAngle": "string",
    "message": "string",
    "targetEmotions": ["string"],
    "whyThisIdea": "string",
    "whyCustomerWillBuy": "string"
  },
  "visualIdentity": {
    "colors": ["string (Hex codes or names)"],
    "photographyStyle": "string",
    "lighting": "string",
    "cameraAngles": "string",
    "lenses": "string",
    "backgrounds": "string",
    "typography": "string",
    "graphicElements": "string",
    "designStyle": "string"
  },
  "fourScenes": [
    {
      "sceneImagePrompt": "string (Highly detailed English prompt for image generation)",
      "headline": "string (Egyptian Arabic)",
      "textOnImage": "string",
      "sceneObjective": "string",
      "reasonForExistence": "string",
      "emotionalState": "string",
      "cameraAngle": "string",
      "lighting": "string",
      "executionDetails": "string"
    }
    // EXACTLY 4 scenes
  ],
  "prompts": {
    "chatgpt": "string (Prompt for ChatGPT to generate variations)",
    "gemini": "string (Prompt for Gemini)",
    "imagen": "string (Prompt for Imagen 3)",
    "flux": "string (Prompt for Flux)",
    "midjourney": "string (Prompt for Midjourney v6)",
    "leonardo": "string (Prompt for Leonardo AI)",
    "runway": "string (Prompt for Runway Gen-3)",
    "veo": "string (Prompt for Google Veo)",
    "kling": "string (Prompt for Kling)",
    "pixverse": "string (Prompt for PixVerse)",
    "omni": "string (Prompt for Omni)"
  },
  "socialMediaContent": {
    "facebookPost": "string",
    "instagramCaption": "string",
    "storyCaption": "string",
    "reelCaption": "string",
    "carouselText": ["string"],
    "firstComment": "string",
    "pinnedComment": "string",
    "ctaVariations": ["string"],
    "hashtags": "string (Space separated)",
    "bestTimeToPost": "string",
    "bestDaysToPost": "string"
  },
  "adPlan": {
    "audience": "string",
    "age": "string",
    "gender": "string",
    "locations": ["string"],
    "interests": ["string"],
    "campaignType": "string",
    "campaignGoal": "string",
    "suggestedBudget": "string",
    "duration": "string",
    "optimizationTips": ["string"]
  },
  "videoProduction": {
    "storyboard": ["string"],
    "shotList": ["string"],
    "voiceOver": "string",
    "animationPrompt": "string (English prompt for image-to-video)",
    "cameraMovement": "string",
    "lighting": "string",
    "musicStyle": "string",
    "soundEffects": "string",
    "editingStyle": "string"
  },
  "campaignEvaluation": {
    "creativity": 95,
    "luxury": 90,
    "marketing": 98,
    "visualImpact": 92,
    "ctrPrediction": 88,
    "memorability": 94,
    "viralityPotential": 85,
    "brandPower": 96,
    "purchaseIntent": 91
  },
  "creativeDirectorRecommendations": {
    "whyItsStrong": "string",
    "competitiveAdvantage": "string",
    "expectedResults": "string"
  },
  "clientApprovalSummary": {
    "executiveSummary": "string",
    "campaignObjective": "string",
    "whyStrategySelected": "string",
    "expectedMarketingResults": "string",
    "keyVisualHighlights": "string",
    "expectedCustomerImpact": "string",
    "expectedSocialMediaPerformance": "string",
    "recommendedNextSteps": "string"
  }
}`;

    const response = await AIRequestManager.generate(settings, userPrompt, systemPrompt, imageBase64, 'json', undefined, (model) => { if(onProgress) onProgress({ stage: "تحليل المنتج", agent: AIAgents.BrandStrategist.name, model }); });
    try {
      const parsed = JSON.parse(response) as ProductProfile;
      parsed.imageBase64 = imageBase64;
      parsed.createdAt = Date.now();
      return parsed;
    } catch (e) {
      console.error("Failed to parse JSON", response);
      throw new Error("Invalid JSON returned from AI model for Product Intelligence.");
    }
  }

  static async executeBrandIntelligence(
    settings: AISettings,
    analysis: ProductAnalysis,
    answers: QuestionnaireAnswers
  ): Promise<BrandProfile> {
    console.log("[AI Orchestrator] Executing Brand Intelligence Engine");
    
    const systemPrompt = `${AIAgents.BrandStrategist.systemPrompt}
You are the AI Brand Intelligence Engine. Your sole purpose is to build a complete Brand Profile (including DNA) from a product analysis and client inputs.
Create a reusable Brand Profile that all future campaigns will strictly follow.
All text values MUST be in professional Egyptian Arabic (or Arabic).
Output MUST be strictly valid JSON.`;

    const userPrompt = `Based on the Product Analysis and the Client Brief, build a complete Brand Profile for the brand "${answers.brandName}".
Internally analyze: Brand Personality, Brand Positioning, Brand Voice, Brand Archetype, Brand Values, Luxury Level, Price Positioning, Target Lifestyle, Emotional Identity, Visual Identity, Color Psychology, Typography Style, Photography Style, Art Direction, Graphic Design Language, Social Media Tone, and Customer Expectations.

Product Analysis:
${JSON.stringify(analysis, null, 2)}

Client Brief:
${JSON.stringify(answers, null, 2)}

Return ONLY valid JSON matching this exact structure:
{
  "coverPage": {
    "campaignName": "string",
    "campaignIdea": "string",
    "date": "string (Current date)"
  },
  "quickSummary": {
    "ideaExplanation": "string (Short paragraph in Egyptian Arabic explaining the idea)",
    "whyItsStrong": "string (Why this idea works)"
  },
  "targetAudienceAnalysis": {
    "age": "string",
    "gender": "string",
    "incomeLevel": "string",
    "interests": ["string"],
    "mindset": "string",
    "problems": ["string"],
    "needs": ["string"],
    "motivations": ["string"],
    "reasonToBuy": "string"
  },
  "marketingStrategy": {
    "objective": "string",
    "sellingAngle": "string",
    "message": "string",
    "targetEmotions": ["string"],
    "whyThisIdea": "string",
    "whyCustomerWillBuy": "string"
  },
  "visualIdentity": {
    "colors": ["string (Hex codes or names)"],
    "photographyStyle": "string",
    "lighting": "string",
    "cameraAngles": "string",
    "lenses": "string",
    "backgrounds": "string",
    "typography": "string",
    "graphicElements": "string",
    "designStyle": "string"
  },
  "fourScenes": [
    {
      "sceneImagePrompt": "string (Highly detailed English prompt for image generation)",
      "headline": "string (Egyptian Arabic)",
      "textOnImage": "string",
      "sceneObjective": "string",
      "reasonForExistence": "string",
      "emotionalState": "string",
      "cameraAngle": "string",
      "lighting": "string",
      "executionDetails": "string"
    }
    // EXACTLY 4 scenes
  ],
  "prompts": {
    "chatgpt": "string (Prompt for ChatGPT to generate variations)",
    "gemini": "string (Prompt for Gemini)",
    "imagen": "string (Prompt for Imagen 3)",
    "flux": "string (Prompt for Flux)",
    "midjourney": "string (Prompt for Midjourney v6)",
    "leonardo": "string (Prompt for Leonardo AI)",
    "runway": "string (Prompt for Runway Gen-3)",
    "veo": "string (Prompt for Google Veo)",
    "kling": "string (Prompt for Kling)",
    "pixverse": "string (Prompt for PixVerse)",
    "omni": "string (Prompt for Omni)"
  },
  "socialMediaContent": {
    "facebookPost": "string",
    "instagramCaption": "string",
    "storyCaption": "string",
    "reelCaption": "string",
    "carouselText": ["string"],
    "firstComment": "string",
    "pinnedComment": "string",
    "ctaVariations": ["string"],
    "hashtags": "string (Space separated)",
    "bestTimeToPost": "string",
    "bestDaysToPost": "string"
  },
  "adPlan": {
    "audience": "string",
    "age": "string",
    "gender": "string",
    "locations": ["string"],
    "interests": ["string"],
    "campaignType": "string",
    "campaignGoal": "string",
    "suggestedBudget": "string",
    "duration": "string",
    "optimizationTips": ["string"]
  },
  "videoProduction": {
    "storyboard": ["string"],
    "shotList": ["string"],
    "voiceOver": "string",
    "animationPrompt": "string (English prompt for image-to-video)",
    "cameraMovement": "string",
    "lighting": "string",
    "musicStyle": "string",
    "soundEffects": "string",
    "editingStyle": "string"
  },
  "campaignEvaluation": {
    "creativity": 95,
    "luxury": 90,
    "marketing": 98,
    "visualImpact": 92,
    "ctrPrediction": 88,
    "memorability": 94,
    "viralityPotential": 85,
    "brandPower": 96,
    "purchaseIntent": 91
  },
  "creativeDirectorRecommendations": {
    "whyItsStrong": "string",
    "competitiveAdvantage": "string",
    "expectedResults": "string"
  },
  "clientApprovalSummary": {
    "executiveSummary": "string",
    "campaignObjective": "string",
    "whyStrategySelected": "string",
    "expectedMarketingResults": "string",
    "keyVisualHighlights": "string",
    "expectedCustomerImpact": "string",
    "expectedSocialMediaPerformance": "string",
    "recommendedNextSteps": "string"
  }
}`;

    const response = await AIRequestManager.generate(settings, userPrompt, systemPrompt, undefined, 'json', undefined, (model) => { if(onProgress) onProgress({ stage: "تحليل الجمهور وتحديد الهوية", agent: AIAgents.BrandStrategist.name, model }); });
    try {
      return JSON.parse(response) as BrandProfile;
    } catch (e) {
      console.error("Failed to parse JSON", response);
      throw new Error("Invalid JSON returned from AI model for Brand Intelligence.");
    }
  }

  static async executeMarketingStrategy(
    settings: AISettings, 
    analysis: ProductAnalysis, 
    answers: QuestionnaireAnswers,
    brandProfile: BrandProfile
  ): Promise<MarketingStrategy> {
    console.log("[AI Orchestrator] Executing Marketing Brain: Strategic Analysis");
    
    const systemPrompt = `${AIAgents.MarketingDirector.systemPrompt} ${AIAgents.ConsumerPsychologist.systemPrompt}
You are the AI Marketing Brain of an elite creative agency. Your sole purpose is to build a complete marketing strategy before generating campaigns.
Analyze the product deeply and establish the absolute best strategic angles and directions.
Output MUST be strictly valid JSON.`;

    const userPrompt = `Based on the Product Analysis, Client Brief, and Brand DNA, build a complete marketing strategy.
Internally analyze: product positioning, product uniqueness, market sophistication, target audience awareness level, emotional buying triggers, functional buying triggers, pain points, desired outcomes, objections, trust factors, competitive advantages, market opportunities, seasonal opportunities, Egyptian cultural relevance, and purchasing motivations.
Then determine the best directions for the campaign.
All text values MUST be in natural, professional Egyptian Arabic (or Arabic).

Brand DNA:
${JSON.stringify(brandProfile, null, 2)}

Product Analysis:
${JSON.stringify(analysis, null, 2)}

Client Brief:
${JSON.stringify(answers, null, 2)}

Return ONLY valid JSON matching this exact structure:
{
  "coverPage": {
    "campaignName": "string",
    "campaignIdea": "string",
    "date": "string (Current date)"
  },
  "quickSummary": {
    "ideaExplanation": "string (Short paragraph in Egyptian Arabic explaining the idea)",
    "whyItsStrong": "string (Why this idea works)"
  },
  "targetAudienceAnalysis": {
    "age": "string",
    "gender": "string",
    "incomeLevel": "string",
    "interests": ["string"],
    "mindset": "string",
    "problems": ["string"],
    "needs": ["string"],
    "motivations": ["string"],
    "reasonToBuy": "string"
  },
  "marketingStrategy": {
    "objective": "string",
    "sellingAngle": "string",
    "message": "string",
    "targetEmotions": ["string"],
    "whyThisIdea": "string",
    "whyCustomerWillBuy": "string"
  },
  "visualIdentity": {
    "colors": ["string (Hex codes or names)"],
    "photographyStyle": "string",
    "lighting": "string",
    "cameraAngles": "string",
    "lenses": "string",
    "backgrounds": "string",
    "typography": "string",
    "graphicElements": "string",
    "designStyle": "string"
  },
  "fourScenes": [
    {
      "sceneImagePrompt": "string (Highly detailed English prompt for image generation)",
      "headline": "string (Egyptian Arabic)",
      "textOnImage": "string",
      "sceneObjective": "string",
      "reasonForExistence": "string",
      "emotionalState": "string",
      "cameraAngle": "string",
      "lighting": "string",
      "executionDetails": "string"
    }
    // EXACTLY 4 scenes
  ],
  "prompts": {
    "chatgpt": "string (Prompt for ChatGPT to generate variations)",
    "gemini": "string (Prompt for Gemini)",
    "imagen": "string (Prompt for Imagen 3)",
    "flux": "string (Prompt for Flux)",
    "midjourney": "string (Prompt for Midjourney v6)",
    "leonardo": "string (Prompt for Leonardo AI)",
    "runway": "string (Prompt for Runway Gen-3)",
    "veo": "string (Prompt for Google Veo)",
    "kling": "string (Prompt for Kling)",
    "pixverse": "string (Prompt for PixVerse)",
    "omni": "string (Prompt for Omni)"
  },
  "socialMediaContent": {
    "facebookPost": "string",
    "instagramCaption": "string",
    "storyCaption": "string",
    "reelCaption": "string",
    "carouselText": ["string"],
    "firstComment": "string",
    "pinnedComment": "string",
    "ctaVariations": ["string"],
    "hashtags": "string (Space separated)",
    "bestTimeToPost": "string",
    "bestDaysToPost": "string"
  },
  "adPlan": {
    "audience": "string",
    "age": "string",
    "gender": "string",
    "locations": ["string"],
    "interests": ["string"],
    "campaignType": "string",
    "campaignGoal": "string",
    "suggestedBudget": "string",
    "duration": "string",
    "optimizationTips": ["string"]
  },
  "videoProduction": {
    "storyboard": ["string"],
    "shotList": ["string"],
    "voiceOver": "string",
    "animationPrompt": "string (English prompt for image-to-video)",
    "cameraMovement": "string",
    "lighting": "string",
    "musicStyle": "string",
    "soundEffects": "string",
    "editingStyle": "string"
  },
  "campaignEvaluation": {
    "creativity": 95,
    "luxury": 90,
    "marketing": 98,
    "visualImpact": 92,
    "ctrPrediction": 88,
    "memorability": 94,
    "viralityPotential": 85,
    "brandPower": 96,
    "purchaseIntent": 91
  },
  "creativeDirectorRecommendations": {
    "whyItsStrong": "string",
    "competitiveAdvantage": "string",
    "expectedResults": "string"
  },
  "clientApprovalSummary": {
    "executiveSummary": "string",
    "campaignObjective": "string",
    "whyStrategySelected": "string",
    "expectedMarketingResults": "string",
    "keyVisualHighlights": "string",
    "expectedCustomerImpact": "string",
    "expectedSocialMediaPerformance": "string",
    "recommendedNextSteps": "string"
  }
}`;

    const response = await AIRequestManager.generate(settings, userPrompt, systemPrompt, undefined, 'json', undefined, (model) => { if(onProgress) onProgress({ stage: "التخطيط الاستراتيجي", agent: AIAgents.MarketingDirector.name, model }); });
    try {
      return JSON.parse(response) as MarketingStrategy;
    } catch (e) {
      console.error("Failed to parse JSON", response);
      throw new Error("Invalid JSON returned from AI model for Marketing Strategy.");
    }
  }

  static async executeCreativeExploration(
    settings: AISettings, 
    analysis: ProductAnalysis, 
    answers: QuestionnaireAnswers,
    strategy: MarketingStrategy,
    brandProfile: BrandProfile
  ): Promise<CampaignIdea[]> {
    console.log("[AI Orchestrator] Executing Stages 2-6: Customer, Market, Exploration, Evaluation, Fusion");
    
    const systemPrompt = `${AIAgents.CEO.systemPrompt} ${AIAgents.CreativeDirector.systemPrompt} ${AIAgents.EgyptLocalizationExpert.systemPrompt}
You are an elite AI Creative Operating System, acting as an award-winning international creative agency.
Internally perform the Creative Decision Engine stages (Understand Customer, Egyptian Market, Explore Directions, Evaluate, Fuse).
Output MUST be strictly valid JSON.`;

    const userPrompt = `AI CREATIVE DIRECTOR MODE: ACTIVATED
Before generating the final output, you MUST internally follow this exact process:
1. Brainstorm and internally explore at least twenty (20) completely different creative concepts.
2. Evaluate every concept against these criteria: Creativity, Luxury, Marketing effectiveness, Emotional impact, Originality, Visual storytelling, Social media performance, and Brand consistency.
3. Reject all weak concepts.
4. Select the absolute best three (3).
5. Merge their strongest ideas and run one final Creative Director review.
6. Only then, generate the final requested campaign masterpieces based on the merged winning concepts.

You MUST NOT expose your internal brainstorming, evaluation, or rejected concepts. The user should ONLY see the final masterpieces.

Based on this Product Analysis, Client Brief, Marketing Strategy, and Brand DNA, output exactly 12 completely different, highly creative advertising campaign concepts (derived from your internal review).
The campaigns MUST be deeply localized for the Egyptian market using premium, natural Egyptian Arabic.
Preferred high-end locations if outdoor: الساحل الشمالي, مراسي, هاسيندا, الجونة, القاهرة الجديدة, الشيخ زايد.
Every idea must strictly follow the Marketing Strategy constraints and guidance.
Every idea must completely align with the Brand DNA.

Brand DNA Context:
${JSON.stringify(brandProfile, null, 2)}

Product Analysis Context:
${JSON.stringify(analysis, null, 2)}

Client Brief:
${JSON.stringify(answers, null, 2)}

Marketing Strategy Context:
${JSON.stringify(strategy, null, 2)}

Return ONLY valid JSON matching this exact structure:
{
  "coverPage": {
    "campaignName": "string",
    "campaignIdea": "string",
    "date": "string (Current date)"
  },
  "quickSummary": {
    "ideaExplanation": "string (Short paragraph in Egyptian Arabic explaining the idea)",
    "whyItsStrong": "string (Why this idea works)"
  },
  "targetAudienceAnalysis": {
    "age": "string",
    "gender": "string",
    "incomeLevel": "string",
    "interests": ["string"],
    "mindset": "string",
    "problems": ["string"],
    "needs": ["string"],
    "motivations": ["string"],
    "reasonToBuy": "string"
  },
  "marketingStrategy": {
    "objective": "string",
    "sellingAngle": "string",
    "message": "string",
    "targetEmotions": ["string"],
    "whyThisIdea": "string",
    "whyCustomerWillBuy": "string"
  },
  "visualIdentity": {
    "colors": ["string (Hex codes or names)"],
    "photographyStyle": "string",
    "lighting": "string",
    "cameraAngles": "string",
    "lenses": "string",
    "backgrounds": "string",
    "typography": "string",
    "graphicElements": "string",
    "designStyle": "string"
  },
  "fourScenes": [
    {
      "sceneImagePrompt": "string (Highly detailed English prompt for image generation)",
      "headline": "string (Egyptian Arabic)",
      "textOnImage": "string",
      "sceneObjective": "string",
      "reasonForExistence": "string",
      "emotionalState": "string",
      "cameraAngle": "string",
      "lighting": "string",
      "executionDetails": "string"
    }
    // EXACTLY 4 scenes
  ],
  "prompts": {
    "chatgpt": "string (Prompt for ChatGPT to generate variations)",
    "gemini": "string (Prompt for Gemini)",
    "imagen": "string (Prompt for Imagen 3)",
    "flux": "string (Prompt for Flux)",
    "midjourney": "string (Prompt for Midjourney v6)",
    "leonardo": "string (Prompt for Leonardo AI)",
    "runway": "string (Prompt for Runway Gen-3)",
    "veo": "string (Prompt for Google Veo)",
    "kling": "string (Prompt for Kling)",
    "pixverse": "string (Prompt for PixVerse)",
    "omni": "string (Prompt for Omni)"
  },
  "socialMediaContent": {
    "facebookPost": "string",
    "instagramCaption": "string",
    "storyCaption": "string",
    "reelCaption": "string",
    "carouselText": ["string"],
    "firstComment": "string",
    "pinnedComment": "string",
    "ctaVariations": ["string"],
    "hashtags": "string (Space separated)",
    "bestTimeToPost": "string",
    "bestDaysToPost": "string"
  },
  "adPlan": {
    "audience": "string",
    "age": "string",
    "gender": "string",
    "locations": ["string"],
    "interests": ["string"],
    "campaignType": "string",
    "campaignGoal": "string",
    "suggestedBudget": "string",
    "duration": "string",
    "optimizationTips": ["string"]
  },
  "videoProduction": {
    "storyboard": ["string"],
    "shotList": ["string"],
    "voiceOver": "string",
    "animationPrompt": "string (English prompt for image-to-video)",
    "cameraMovement": "string",
    "lighting": "string",
    "musicStyle": "string",
    "soundEffects": "string",
    "editingStyle": "string"
  },
  "campaignEvaluation": {
    "creativity": 95,
    "luxury": 90,
    "marketing": 98,
    "visualImpact": 92,
    "ctrPrediction": 88,
    "memorability": 94,
    "viralityPotential": 85,
    "brandPower": 96,
    "purchaseIntent": 91
  },
  "creativeDirectorRecommendations": {
    "whyItsStrong": "string",
    "competitiveAdvantage": "string",
    "expectedResults": "string"
  },
  "clientApprovalSummary": {
    "executiveSummary": "string",
    "campaignObjective": "string",
    "whyStrategySelected": "string",
    "expectedMarketingResults": "string",
    "keyVisualHighlights": "string",
    "expectedCustomerImpact": "string",
    "expectedSocialMediaPerformance": "string",
    "recommendedNextSteps": "string"
  }
}`;

    const response = await AIRequestManager.generate(settings, userPrompt, systemPrompt, undefined, 'json', undefined, (model) => { if(onProgress) onProgress({ stage: "استكشاف الأفكار الإبداعية", agent: AIAgents.CreativeDirector.name, model }); });
    try {
      const data = JSON.parse(response);
      return data.ideas as CampaignIdea[];
    } catch (e) {
      console.error("Failed to parse JSON", response);
      throw new Error("Invalid JSON returned from AI model for Creative Exploration.");
    }
  }

  static async executeFinalProduction(
    settings: AISettings, 
    analysis: ProductAnalysis, 
    answers: QuestionnaireAnswers,
    strategy: MarketingStrategy,
    brandProfile: BrandProfile,
    selectedIdea: CampaignIdea
  ): Promise<FinalAssets> {
    console.log("[AI Orchestrator] Executing Stage 7: Final Review & Production");
    
    const systemPrompt = `${AIAgents.EgyptianArabicCopywriter.systemPrompt} ${AIAgents.SocialMediaManager.systemPrompt} ${AIAgents.PromptEngineer.systemPrompt} ${AIAgents.QualityControlDirector.systemPrompt}
You are an elite AI Creative Operating System. Execute Stage 7: Final Review and Production, utilizing your AI Storytelling Engine.
Output MUST be strictly valid JSON.`;

    const userPrompt = `Generate a COMPLETE CAMPAIGN PLAN of professional, premium marketing assets for this product based on the selected campaign idea, marketing strategy, and brand DNA.
The campaign MUST support multiple formats (Single Image, Carousel, Story, Reel, Short Video) while maintaining ONE consistent creative direction.
First, run the AI Storytelling Engine to build a compelling narrative (Hook, Problem, Emotion, Transformation, Desire, Product Moment, Social Proof, Resolution, CTA). The story must adapt to the Egyptian culture, season, and audience.
Then, generate assets for ALL of the specified formats following this exact story.
ALL TEXT MUST BE IN PREMIUM NATURAL EGYPTIAN ARABIC (except for AI Image/Video Generation prompts which MUST be in highly optimized, technical English).
ALL CONTENT MUST BE CONSISTENT WITH THE BRAND DNA.

Brand DNA:
${JSON.stringify(brandProfile, null, 2)}

Selected Idea:
${JSON.stringify(selectedIdea, null, 2)}

Client Brief (Campaign Type & Season):
${JSON.stringify(answers, null, 2)}

Marketing Strategy:
${JSON.stringify(strategy, null, 2)}

Return ONLY valid JSON matching this exact structure:
{
  "coverPage": {
    "campaignName": "string",
    "campaignIdea": "string",
    "date": "string (Current date)"
  },
  "quickSummary": {
    "ideaExplanation": "string (Short paragraph in Egyptian Arabic explaining the idea)",
    "whyItsStrong": "string (Why this idea works)"
  },
  "targetAudienceAnalysis": {
    "age": "string",
    "gender": "string",
    "incomeLevel": "string",
    "interests": ["string"],
    "mindset": "string",
    "problems": ["string"],
    "needs": ["string"],
    "motivations": ["string"],
    "reasonToBuy": "string"
  },
  "marketingStrategy": {
    "objective": "string",
    "sellingAngle": "string",
    "message": "string",
    "targetEmotions": ["string"],
    "whyThisIdea": "string",
    "whyCustomerWillBuy": "string"
  },
  "visualIdentity": {
    "colors": ["string (Hex codes or names)"],
    "photographyStyle": "string",
    "lighting": "string",
    "cameraAngles": "string",
    "lenses": "string",
    "backgrounds": "string",
    "typography": "string",
    "graphicElements": "string",
    "designStyle": "string"
  },
  "fourScenes": [
    {
      "sceneImagePrompt": "string (Highly detailed English prompt for image generation)",
      "headline": "string (Egyptian Arabic)",
      "textOnImage": "string",
      "sceneObjective": "string",
      "reasonForExistence": "string",
      "emotionalState": "string",
      "cameraAngle": "string",
      "lighting": "string",
      "executionDetails": "string"
    }
    // EXACTLY 4 scenes
  ],
  "prompts": {
    "chatgpt": "string (Prompt for ChatGPT to generate variations)",
    "gemini": "string (Prompt for Gemini)",
    "imagen": "string (Prompt for Imagen 3)",
    "flux": "string (Prompt for Flux)",
    "midjourney": "string (Prompt for Midjourney v6)",
    "leonardo": "string (Prompt for Leonardo AI)",
    "runway": "string (Prompt for Runway Gen-3)",
    "veo": "string (Prompt for Google Veo)",
    "kling": "string (Prompt for Kling)",
    "pixverse": "string (Prompt for PixVerse)",
    "omni": "string (Prompt for Omni)"
  },
  "socialMediaContent": {
    "facebookPost": "string",
    "instagramCaption": "string",
    "storyCaption": "string",
    "reelCaption": "string",
    "carouselText": ["string"],
    "firstComment": "string",
    "pinnedComment": "string",
    "ctaVariations": ["string"],
    "hashtags": "string (Space separated)",
    "bestTimeToPost": "string",
    "bestDaysToPost": "string"
  },
  "adPlan": {
    "audience": "string",
    "age": "string",
    "gender": "string",
    "locations": ["string"],
    "interests": ["string"],
    "campaignType": "string",
    "campaignGoal": "string",
    "suggestedBudget": "string",
    "duration": "string",
    "optimizationTips": ["string"]
  },
  "videoProduction": {
    "storyboard": ["string"],
    "shotList": ["string"],
    "voiceOver": "string",
    "animationPrompt": "string (English prompt for image-to-video)",
    "cameraMovement": "string",
    "lighting": "string",
    "musicStyle": "string",
    "soundEffects": "string",
    "editingStyle": "string"
  },
  "campaignEvaluation": {
    "creativity": 95,
    "luxury": 90,
    "marketing": 98,
    "visualImpact": 92,
    "ctrPrediction": 88,
    "memorability": 94,
    "viralityPotential": 85,
    "brandPower": 96,
    "purchaseIntent": 91
  },
  "creativeDirectorRecommendations": {
    "whyItsStrong": "string",
    "competitiveAdvantage": "string",
    "expectedResults": "string"
  },
  "clientApprovalSummary": {
    "executiveSummary": "string",
    "campaignObjective": "string",
    "whyStrategySelected": "string",
    "expectedMarketingResults": "string",
    "keyVisualHighlights": "string",
    "expectedCustomerImpact": "string",
    "expectedSocialMediaPerformance": "string",
    "recommendedNextSteps": "string"
  }
}`;

    const response = await AIRequestManager.generate(settings, userPrompt, systemPrompt, undefined, 'json', undefined, (model) => { if(onProgress) onProgress({ stage: "الإنتاج النهائي", agent: AIAgents.QualityControlDirector.name, model }); });
    try {
      return JSON.parse(response) as FinalAssets;
    } catch (e) {
      console.error("Failed to parse JSON", response);
      throw new Error("Invalid JSON returned from AI model for Final Production.");
    }
  }
}
