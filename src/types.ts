export interface ProductAnalysis {
  category: string;
  type: string;
  materials: string[];
  colors: string[];
  texture: string;
  targetAudience: string;
  premiumLevel: string;
  usageOccasions: string[];
  emotionalAppeal: string;
  brandPersonality: string;
  competitiveAdvantages: string[];
  lifestyle: string;
  marketingOpportunities: string[];
}

export interface ProductProfile {
  id: string;
  name: string;
  imageBase64: string;
  category: string;
  variants: string[];
  materials: string[];
  features: string[];
  benefits: string[];
  targetAudience: string;
  previousCampaigns: string[];
  generatedPrompts: string[];
  generatedVideos: string[];
  generatedCopywriting: string[];
  analysis: ProductAnalysis;
  createdAt: number;
}

export interface MarketingStrategy {
  analysis: {
    productPositioning: string;
    productUniqueness: string;
    marketSophistication: string;
    targetAudienceAwarenessLevel: string;
    emotionalBuyingTriggers: string[];
    functionalBuyingTriggers: string[];
    painPoints: string[];
    desiredOutcomes: string[];
    objections: string[];
    trustFactors: string[];
    competitiveAdvantages: string[];
    marketOpportunities: string[];
    seasonalOpportunities: string;
    egyptianCulturalRelevance: string;
    purchasingMotivations: string[];
  };
  strategy: {
    bestMarketingAngle: string;
    bestEmotionalAngle: string;
    bestCampaignObjective: string;
    bestCreativeDirection: string;
    bestPhotographyDirection: string;
    bestStorytellingDirection: string;
    bestCTA: string;
    bestPlatform: string;
    bestContentFormat: string;
    bestVisualStyle: string;
  };
}

export interface BrandDNA {
  brandPersonality: string;
  brandPositioning: string;
  brandVoice: string;
  brandArchetype: string;
  brandValues: string[];
  luxuryLevel: string;
  pricePositioning: string;
  targetLifestyle: string;
  emotionalIdentity: string;
  visualIdentity: string;
  colorPsychology: string;
  typographyStyle: string;
  photographyStyle: string;
  artDirection: string;
  graphicDesignLanguage: string;
  socialMediaTone: string;
  customerExpectations: string[];
}

export interface BrandProfile {
  id: string;
  name: string;
  logo?: string;
  brandDNA: BrandDNA;
  brandColors: string[];
  typography: string;
  audience: string;
  products: string[];
  previousCampaigns: string[];
  preferredCreativeStyle: string;
  preferredEgyptianLocations: string[];
  preferredCopywritingTone: string;
  createdAt: number;
}

export interface QuestionnaireAnswers {
  brandName: string;
  targetMarket: string;
  audienceType: string;
  campaignGoal: string;
  platform: string;
  campaignType: string;
  season: string;
  gender: string;
}

export interface CampaignIdea {
  id: string;
  conceptName: string;
  creativeIdea: string;
  marketingAngle: string;
  environment: string;
  cameraStyle: string;
  lighting: string;
  mood: string;
  colorPalette: string;
  headline: string;
  caption: string;
  cta: string;
}

export interface FinalAssets {
  coverPage: {
    campaignName: string;
    campaignIdea: string;
    date: string;
  };
  quickSummary: {
    ideaExplanation: string;
    whyItsStrong: string;
  };
  targetAudienceAnalysis: {
    age: string;
    gender: string;
    incomeLevel: string;
    interests: string[];
    mindset: string;
    problems: string[];
    needs: string[];
    motivations: string[];
    reasonToBuy: string;
  };
  marketingStrategy: {
    objective: string;
    sellingAngle: string;
    message: string;
    targetEmotions: string[];
    whyThisIdea: string;
    whyCustomerWillBuy: string;
  };
  visualIdentity: {
    colors: string[];
    photographyStyle: string;
    lighting: string;
    cameraAngles: string;
    lenses: string;
    backgrounds: string;
    typography: string;
    graphicElements: string;
    designStyle: string;
  };
  fourScenes: {
    sceneImagePrompt: string;
    headline: string;
    textOnImage: string;
    sceneObjective: string;
    reasonForExistence: string;
    emotionalState: string;
    cameraAngle: string;
    lighting: string;
    executionDetails: string;
  }[];
  prompts: {
    chatgpt: string;
    gemini: string;
    imagen: string;
    flux: string;
    midjourney: string;
    leonardo: string;
    runway: string;
    veo: string;
    kling: string;
    pixverse: string;
    omni: string;
  };
  socialMediaContent: {
    facebookPost: string;
    instagramCaption: string;
    storyCaption: string;
    reelCaption: string;
    carouselText: string[];
    firstComment: string;
    pinnedComment: string;
    ctaVariations: string[];
    hashtags: string;
    bestTimeToPost: string;
    bestDaysToPost: string;
  };
  adPlan: {
    audience: string;
    age: string;
    gender: string;
    locations: string[];
    interests: string[];
    campaignType: string;
    campaignGoal: string;
    suggestedBudget: string;
    duration: string;
    optimizationTips: string[];
  };
  videoProduction: {
    storyboard: string[];
    shotList: string[];
    voiceOver: string;
    animationPrompt: string;
    cameraMovement: string;
    lighting: string;
    musicStyle: string;
    soundEffects: string;
    editingStyle: string;
  };
  campaignEvaluation: {
    creativity: number;
    luxury: number;
    marketing: number;
    visualImpact: number;
    ctrPrediction: number;
    memorability: number;
    viralityPotential: number;
    brandPower: number;
    purchaseIntent: number;
  };
  creativeDirectorRecommendations: {
    whyItsStrong: string;
    competitiveAdvantage: string;
    expectedResults: string;
  };
  clientApprovalSummary: {
    executiveSummary: string;
    campaignObjective: string;
    whyStrategySelected: string;
    expectedMarketingResults: string;
    keyVisualHighlights: string;
    expectedCustomerImpact: string;
    expectedSocialMediaPerformance: string;
    recommendedNextSteps: string;
  };
}
