import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Wand2, Copy, CheckCircle2, AlertCircle, X, Image as ImageIcon, Video, Loader2 } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import { PromptOptimizerEngine, PLATFORMS, OptimizedPrompts } from '../lib/ai/promptOptimizer';
import { cn } from '../lib/utils';

export function PromptOptimizerUI() {
  const { settings } = useSettings();
  const [basePrompt, setBasePrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<OptimizedPrompts | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleOptimize = async () => {
    if (!basePrompt.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    try {
      const data = await PromptOptimizerEngine.optimize(settings, basePrompt);
      setResults(data);
    } catch (err: any) {
      setError(err.message || 'Failed to optimize prompts.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const imagePlatforms = PLATFORMS.filter(p => p.type === 'image');
  const videoPlatforms = PLATFORMS.filter(p => p.type === 'video');

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-8 pb-12">
      <div className="bg-[#050505] border border-white/10 p-6 md:p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-2xl font-black text-white mb-2 flex items-center gap-3">
            <Wand2 className="w-6 h-6 text-indigo-400" />
            Prompt Optimization Engine
          </h2>
          <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
            Write your concept once. The engine automatically translates and optimizes your idea into the perfect, platform-specific prompt for every major AI image and video generator.
          </p>

          <div className="flex flex-col gap-4">
            <textarea
              value={basePrompt}
              onChange={(e) => setBasePrompt(e.target.value)}
              placeholder="Describe your scene or concept here... (e.g. A futuristic cyberpunk city street glowing with neon, raining, hyperrealistic)"
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all min-h-[120px] resize-y"
              dir="auto"
            />
            
            <button
              onClick={handleOptimize}
              disabled={isGenerating || !basePrompt.trim()}
              className="self-end px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white text-sm font-bold rounded-xl transition-all flex items-center gap-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Optimizing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Optimize for All Platforms
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-start gap-3 text-red-400"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-bold text-sm mb-1">Optimization Error</h3>
              <p className="text-sm opacity-90">{error}</p>
            </div>
            <button onClick={() => setError(null)} className="p-1.5 hover:bg-red-500/20 rounded-md transition-colors">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-8"
          >
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-white/10 pb-3">
                <ImageIcon className="w-5 h-5 text-emerald-400" />
                Image Generation Platforms
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {imagePlatforms.map(platform => (
                  <PlatformCard
                    key={platform.id}
                    platform={platform}
                    prompt={results.optimized[platform.id] || "No output generated."}
                    isCopied={copiedId === platform.id}
                    onCopy={() => copyToClipboard(results.optimized[platform.id] || "", platform.id)}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-white/10 pb-3">
                <Video className="w-5 h-5 text-cyan-400" />
                Video Generation Platforms
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {videoPlatforms.map(platform => (
                  <PlatformCard
                    key={platform.id}
                    platform={platform}
                    prompt={results.optimized[platform.id] || "No output generated."}
                    isCopied={copiedId === platform.id}
                    onCopy={() => copyToClipboard(results.optimized[platform.id] || "", platform.id)}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface PlatformCardProps {
  platform: any;
  prompt: string;
  isCopied: boolean;
  onCopy: () => void;
}

const PlatformCard: React.FC<PlatformCardProps> = ({ platform, prompt, isCopied, onCopy }) => {
  return (
    <div className="bg-[#050505] border border-white/5 rounded-2xl p-5 flex flex-col group hover:border-white/10 transition-colors relative">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-bold text-zinc-200">{platform.name}</h4>
        <button
          onClick={onCopy}
          className="p-1.5 bg-white/5 hover:bg-white/10 rounded-md transition-colors text-zinc-400 hover:text-white"
          title="Copy prompt"
        >
          {isCopied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
      <div className="flex-1 bg-[#0a0a0a] border border-white/5 rounded-xl p-3">
        <p className="text-xs font-mono text-zinc-400 leading-relaxed max-h-[160px] overflow-y-auto no-scrollbar">
          {prompt}
        </p>
      </div>
    </div>
  );
};
