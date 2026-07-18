import React from 'react';
import { MarketingStrategy } from '../types';
import { Target, Lightbulb, Users, Shield, TrendingUp, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface MarketingStrategyViewProps {
  strategy: MarketingStrategy;
  onContinue: () => void;
  isLoading: boolean;
}

export function MarketingStrategyView({ strategy, onContinue, isLoading }: MarketingStrategyViewProps) {
  return (
    <div className="space-y-8">
      <div className="mb-10 border-b border-white/5 pb-8">
        <h2 className="text-3xl font-bold tracking-tight mb-2">The Marketing Brain</h2>
        <p className="text-zinc-400">Strategic analysis and campaign direction powered by the AI Marketing Brain.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#050505] rounded-3xl border border-white/5 p-6 hover:border-white/10 transition-colors">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-purple-400" />
            </div>
            <h3 className="text-lg font-bold">Positioning & Market</h3>
          </div>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Product Positioning</p>
              <p className="text-sm text-zinc-300 bg-white/5 p-3 rounded-xl">{strategy.analysis.productPositioning}</p>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Uniqueness</p>
              <p className="text-sm text-zinc-300 bg-white/5 p-3 rounded-xl">{strategy.analysis.productUniqueness}</p>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Target Audience Awareness</p>
              <p className="text-sm text-zinc-300 bg-white/5 p-3 rounded-xl">{strategy.analysis.targetAudienceAwarenessLevel}</p>
            </div>
          </div>
        </div>

        <div className="bg-[#050505] rounded-3xl border border-white/5 p-6 hover:border-white/10 transition-colors">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="text-lg font-bold">Psychological Triggers</h3>
          </div>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Emotional Buying Triggers</p>
              <div className="flex flex-wrap gap-2">
                {strategy.analysis.emotionalBuyingTriggers.map((t, i) => (
                  <span key={i} className="text-xs bg-white/5 text-zinc-300 px-3 py-1.5 rounded-lg border border-white/10">{t}</span>
                ))}
              </div>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Functional Buying Triggers</p>
              <div className="flex flex-wrap gap-2">
                {strategy.analysis.functionalBuyingTriggers.map((t, i) => (
                  <span key={i} className="text-xs bg-white/5 text-zinc-300 px-3 py-1.5 rounded-lg border border-white/10">{t}</span>
                ))}
              </div>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Pain Points</p>
              <div className="flex flex-wrap gap-2">
                {strategy.analysis.painPoints.map((t, i) => (
                  <span key={i} className="text-xs bg-white/5 text-zinc-300 px-3 py-1.5 rounded-lg border border-white/10">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-indigo-500/5 rounded-3xl border border-indigo-500/10 p-8 mt-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-indigo-400" />
          </div>
          <h3 className="text-xl font-bold text-indigo-100">Strategic Direction</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Best Marketing Angle</p>
            <p className="text-base text-zinc-200">{strategy.strategy.bestMarketingAngle}</p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Best Emotional Angle</p>
            <p className="text-base text-zinc-200">{strategy.strategy.bestEmotionalAngle}</p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Creative Direction</p>
            <p className="text-base text-zinc-200">{strategy.strategy.bestCreativeDirection}</p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Photography & Storytelling</p>
            <p className="text-base text-zinc-200">{strategy.strategy.bestPhotographyDirection} • {strategy.strategy.bestStorytellingDirection}</p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Best Platform & Format</p>
            <p className="text-base text-zinc-200">{strategy.strategy.bestPlatform} — {strategy.strategy.bestContentFormat}</p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Primary CTA</p>
            <p className="text-base font-medium bg-indigo-500/20 text-indigo-200 p-3 rounded-xl border border-indigo-500/30 inline-block">{strategy.strategy.bestCTA}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-8">
        <button
          onClick={onContinue}
          disabled={isLoading}
          className="bg-white text-black px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
          ) : (
            <Zap className="w-5 h-5 group-hover:scale-110 transition-transform" />
          )}
          Generate Campaigns from Strategy
        </button>
      </div>
    </div>
  );
}
