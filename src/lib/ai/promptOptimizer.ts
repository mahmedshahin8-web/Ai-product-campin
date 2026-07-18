import { AISettings } from '../../contexts/SettingsContext';
import { AIRequestManager } from './requestManager';

export type PlatformType = 'image' | 'video';

export interface PromptPlatform {
  id: string;
  name: string;
  type: PlatformType;
  strategy: string;
}

export const PLATFORMS: PromptPlatform[] = [
  // Image Platforms
  {
    id: 'chatgpt',
    name: 'ChatGPT Images (DALL-E 3)',
    type: 'image',
    strategy: 'Use highly descriptive, narrative, and complete sentences. Describe the mood, lighting, characters, and background in detail. DALL-E prefers explicit instructions over keyword salads.'
  },
  {
    id: 'gemini',
    name: 'Gemini (Imagen)',
    type: 'image',
    strategy: 'Focus on clear, concise, and realistic descriptions. Specify photographic details like lens type, lighting (e.g., golden hour, studio lighting), and material textures. Avoid overly abstract concepts.'
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    type: 'image',
    strategy: 'Use comma-separated keywords, artistic mediums, and technical parameters. Focus on subject, medium, environment, lighting, color, mood, and composition. End with aspect ratio like --ar 16:9 if applicable. Do not use full conversational sentences.'
  },
  {
    id: 'flux',
    name: 'Flux',
    type: 'image',
    strategy: 'Flux excels at text rendering and prompt adherence. Be extremely literal and precise about spatial relationships, text that should appear in the image, and structural details. Use natural language with clear subject-action-environment structure.'
  },
  {
    id: 'imagen',
    name: 'Imagen 3',
    type: 'image',
    strategy: 'Similar to Gemini but focus strictly on high-fidelity photorealism. Detail the camera angles, specific lighting conditions, and hyper-realistic textures. Keep it descriptive but structured.'
  },
  {
    id: 'leonardo',
    name: 'Leonardo AI',
    type: 'image',
    strategy: 'Combine narrative descriptions with artistic keywords (e.g., octane render, unreal engine 5, masterpiece). Works well with style-specific triggers and detailed atmospheric descriptions.'
  },
  // Video Platforms
  {
    id: 'runway',
    name: 'Runway Gen-3',
    type: 'video',
    strategy: 'Focus heavily on camera movement (pan, tilt, zoom, tracking shot) and the evolution of the scene over time. Use clear temporal descriptions (e.g., "The camera slowly pans left as the sun sets"). Specify frame rate or motion style if needed.'
  },
  {
    id: 'veo',
    name: 'Google Veo',
    type: 'video',
    strategy: 'Use highly cinematic language. Describe the establishing shot, the subject action, and the camera dynamics. Emphasize lighting shifts and natural, fluid motion.'
  },
  {
    id: 'kling',
    name: 'Kling',
    type: 'video',
    strategy: 'Provide step-by-step sequential descriptions of the action. Kling excels at complex subject interactions and physics. Describe exactly how subjects move and interact with their environment.'
  },
  {
    id: 'pixverse',
    name: 'PixVerse',
    type: 'video',
    strategy: 'Focus on dramatic motion and visual flair. Use descriptive terms for visual effects, speed (e.g., slow motion, timelapse), and dynamic camera angles.'
  },
  {
    id: 'omni',
    name: 'Omni',
    type: 'video',
    strategy: 'Combine audio-visual alignment concepts if applicable. Focus on the narrative flow, character expressiveness, and realistic environmental dynamics.'
  }
];

export interface OptimizedPrompts {
  basePrompt: string;
  optimized: Record<string, string>;
}

export class PromptOptimizerEngine {
  static async optimize(settings: AISettings, basePrompt: string): Promise<OptimizedPrompts> {
    console.log("[Prompt Optimizer Engine] Starting optimization for all platforms...");

    const systemPrompt = `You are a Master AI Prompt Engineer. Your task is to take a base concept or prompt provided by the user, and translate it into highly optimized, platform-specific prompts.
Do NOT output identical prompts for different platforms. Tailor each prompt specifically using the strategies provided.
Output MUST be strictly valid JSON.`;

    const platformsContext = PLATFORMS.map(p => `- **${p.id} (${p.name})**: ${p.strategy}`).join('\n');

    const userPrompt = `Base Prompt / Concept:
"${basePrompt}"

Optimize this base prompt for the following AI generation platforms based on their specific best practices:
${platformsContext}

Return ONLY valid JSON matching this exact structure:
{
  "chatgpt": "string (optimized prompt for DALL-E 3)",
  "gemini": "string",
  "midjourney": "string",
  "flux": "string",
  "imagen": "string",
  "leonardo": "string",
  "runway": "string",
  "veo": "string",
  "kling": "string",
  "pixverse": "string",
  "omni": "string"
}`;

    const response = await AIRequestManager.generate(settings, userPrompt, systemPrompt, undefined, 'json');
    try {
      const parsed = JSON.parse(response);
      return {
        basePrompt,
        optimized: parsed
      };
    } catch (e) {
      console.error("Failed to parse JSON for Prompt Optimizer", response);
      throw new Error("Invalid JSON returned from AI model for Prompt Optimization.");
    }
  }
}
