import re

with open('src/lib/ai/orchestrator.ts', 'r') as f:
    content = f.read()

pattern = r'Return ONLY valid JSON matching this exact structure:.*?\}`'

replacement = """Return ONLY valid JSON matching this exact structure:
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
}`"""

new_content = re.sub(pattern, replacement, content, flags=re.DOTALL)

with open('src/lib/ai/orchestrator.ts', 'w') as f:
    f.write(new_content)

