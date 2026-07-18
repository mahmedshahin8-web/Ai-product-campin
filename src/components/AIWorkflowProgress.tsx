import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Brain, Bot, Loader2 } from 'lucide-react';
import { AIProgressState } from '../lib/ai/orchestrator';

interface Props {
  state: AIProgressState | null;
  error?: string | null;
}

export function AIWorkflowProgress({ state, error }: Props) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  if (!state) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-8 bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl space-y-6"
      >
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <div className="relative flex items-center justify-center w-20 h-20">
            <div className="absolute inset-0 border-t-2 border-l-2 border-indigo-500 rounded-full animate-spin"></div>
            <div className="absolute inset-2 border-r-2 border-b-2 border-purple-500 rounded-full animate-spin direction-reverse"></div>
            <Brain className="w-8 h-8 text-white animate-pulse" />
          </div>
          
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">{state.stage}</h2>
            {error && <p className="text-sm text-red-400 mt-2">{error}</p>}
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-white/5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-400 flex items-center gap-2"><Bot className="w-4 h-4" /> العميل الذكي</span>
            <span className="text-white font-medium">{state.agent}</span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-400 flex items-center gap-2"><Sparkles className="w-4 h-4" /> الموديل</span>
            <span className="text-white font-medium">{state.model || 'جاري البحث...'}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-400 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> الوقت المنقضي</span>
            <span className="text-white font-medium tabular-nums">{formatTime(elapsed)}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
