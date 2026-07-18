import React from 'react';
import { CampaignIdea } from '../types';
import { motion } from 'motion/react';
import { Lightbulb, Camera, Palette, Type, MousePointerClick, ArrowLeft } from 'lucide-react';

interface Props {
  ideas: CampaignIdea[];
  onSelect: (idea: CampaignIdea) => void;
  isLoading: boolean;
}

export function CampaignIdeas({ ideas, onSelect, isLoading }: Props) {
  if (ideas.length === 0) return null;

  return (
    <div className="space-y-12 relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-8">
        <div className="space-y-3">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-blue-500/20 flex items-center justify-center border border-indigo-500/30">
              <Lightbulb className="w-6 h-6 text-indigo-400" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white">أفكار الحملة</h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-xl leading-relaxed">
            تم ابتكار ١٢ توجه فني مختلف للحملة الإعلانية. اختر الفكرة الأنسب لإنتاج المحتوى الكامل من تصميمات ومحتوى وفيديو.
          </p>
        </div>
        <div className="px-4 py-2 bg-[#050505] border border-white/10 rounded-xl text-xs font-bold font-mono text-zinc-400 shadow-inner">
          12 CONCEPTS GENERATED
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ideas.map((idea, idx) => (
          <motion.div
            key={idea.id || idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.03, duration: 0.4 }}
            className="group relative bg-[#050505] text-zinc-100 rounded-[2rem] p-7 border border-white/10 hover:border-indigo-500/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(99,102,241,0.1)] cursor-pointer flex flex-col h-full overflow-hidden"
            onClick={() => onSelect(idea)}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="flex items-center justify-between text-xs mb-5">
              <span className="text-indigo-400 font-bold tracking-widest uppercase font-mono bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">Concept {(idx + 1).toString().padStart(2, '0')}</span>
            </div>

            <h3 className="text-xl font-bold mb-3 line-clamp-2 leading-snug text-white">{idea.conceptName}</h3>
            <p className="text-sm text-zinc-400 mb-8 line-clamp-3 leading-relaxed flex-1">{idea.creativeIdea}</p>
            
            <div className="space-y-4 pt-5 border-t border-white/10">
              <div className="flex items-start gap-3">
                <Camera className="w-4 h-4 mt-0.5 text-zinc-500 shrink-0 group-hover:text-indigo-400 transition-colors" />
                <div className="text-xs">
                  <span className="text-zinc-300 font-medium">{idea.cameraStyle}</span>
                  <span className="text-zinc-700 mx-2">•</span>
                  <span className="text-zinc-500">{idea.environment}</span>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Palette className="w-4 h-4 mt-0.5 text-zinc-500 shrink-0 group-hover:text-indigo-400 transition-colors" />
                <div className="text-xs text-zinc-400 line-clamp-1">{idea.mood} • {idea.colorPalette}</div>
              </div>

              <div className="flex items-start gap-3">
                <Type className="w-4 h-4 mt-0.5 text-zinc-500 shrink-0 group-hover:text-indigo-400 transition-colors" />
                <div className="text-xs font-bold text-zinc-200 line-clamp-2 leading-relaxed tracking-wide">"{idea.headline}"</div>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between pt-5 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
              <span className="text-sm font-bold text-indigo-400">تنفيذ الحملة بالكامل</span>
              <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center">
                <ArrowLeft className="w-4 h-4 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {isLoading && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center">
          <div className="relative flex items-center justify-center w-24 h-24 mb-8">
            <div className="absolute inset-0 border-t-2 border-l-2 border-indigo-500 rounded-full animate-spin"></div>
            <div className="absolute inset-2 border-r-2 border-b-2 border-blue-500 rounded-full animate-spin direction-reverse"></div>
            <Lightbulb className="w-8 h-8 text-white animate-pulse" />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white tracking-tight">جاري إنتاج الحملة المتكاملة...</h3>
          <p className="text-zinc-400 text-sm md:text-base max-w-lg text-center leading-relaxed">
            الذكاء الاصطناعي يقوم الآن بتجهيز المحتوى الإبداعي، برومبتات التصميم، ورسم خطة الإنتاج الكاملة.
          </p>
        </div>
      )}
    </div>
  );
}
