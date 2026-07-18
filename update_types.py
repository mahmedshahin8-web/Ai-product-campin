import re

with open('src/types.ts', 'r') as f:
    content = f.read()

# Replace FinalAssets entirely
pattern = r'export interface FinalAssets \{.*'
replacement = """export interface FinalAssets {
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
"""

new_content = re.sub(pattern, replacement, content, flags=re.DOTALL)

with open('src/types.ts', 'w') as f:
    f.write(new_content)
