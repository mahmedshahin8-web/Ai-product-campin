import React from 'react';
import { ProductAnalysis } from '../types';
import { motion } from 'motion/react';
import { Sparkles, Target, Zap, Briefcase, ChevronLeft } from 'lucide-react';

interface Props {
  analysis: ProductAnalysis;
}

export function ProductAnalysisCard({ analysis }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative bg-[#050505] text-zinc-100 rounded-[2rem] p-8 border border-white/10 shadow-2xl overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 pointer-events-none transition-opacity duration-500 opacity-50 group-hover:opacity-100" />
      
      <div className="relative flex items-center gap-4 mb-8 pb-8 border-b border-white/10">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 flex items-center justify-center border border-blue-500/30 shadow-inner">
          <Sparkles className="w-6 h-6 text-blue-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">تحليل الذكاء الاصطناعي</h2>
          <p className="text-sm text-zinc-400 mt-1">تم استخراج البيانات البصرية والتسويقية للمنتج بنجاح</p>
        </div>
      </div>

      <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-[#0a0a0a] p-5 rounded-2xl border border-white/5 shadow-inner hover:border-white/10 transition-colors">
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 mb-2 font-mono">الفئة</div>
          <div className="text-sm font-bold text-zinc-200 truncate" title={`${analysis.category} - ${analysis.type}`}>
            {analysis.category}
          </div>
        </div>
        
        <div className="bg-[#0a0a0a] p-5 rounded-2xl border border-white/5 shadow-inner hover:border-white/10 transition-colors">
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 mb-2 font-mono">الخامات</div>
          <div className="text-sm font-bold text-zinc-200 truncate" title={analysis.materials.join('، ')}>
            {analysis.materials[0]} {analysis.materials.length > 1 && 'وغيرها'}
          </div>
        </div>

        <div className="bg-[#0a0a0a] p-5 rounded-2xl border border-white/5 shadow-inner hover:border-white/10 transition-colors">
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 mb-2 font-mono">الشخصية</div>
          <div className="text-sm font-bold text-zinc-200 truncate" title={analysis.brandPersonality}>
            {analysis.brandPersonality}
          </div>
        </div>

        <div className="bg-[#0a0a0a] p-5 rounded-2xl border border-white/5 shadow-inner hover:border-white/10 transition-colors">
          <div className="text-[10px] uppercase tracking-widest text-zinc-500 mb-2 font-mono">الجمهور</div>
          <div className="text-sm font-bold text-zinc-200 truncate" title={analysis.targetAudience}>
            {analysis.targetAudience}
          </div>
        </div>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-5">
          <h3 className="text-sm font-bold text-zinc-300 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            نقاط التميز التنافسية
          </h3>
          <ul className="space-y-3">
            {analysis.competitiveAdvantages.slice(0, 3).map((adv, idx) => (
              <li key={idx} className="flex items-start gap-3 group/item">
                <ChevronLeft className="w-4 h-4 text-amber-500/50 shrink-0 mt-0.5 group-hover/item:text-amber-400 transition-colors" />
                <span className="text-sm text-zinc-400 leading-relaxed group-hover/item:text-zinc-200 transition-colors">{adv}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="space-y-5">
          <h3 className="text-sm font-bold text-zinc-300 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-emerald-400" />
            فرص تسويقية مقترحة
          </h3>
          <ul className="space-y-3">
            {analysis.marketingOpportunities.slice(0, 3).map((opp, idx) => (
              <li key={idx} className="flex items-start gap-3 group/item">
                <ChevronLeft className="w-4 h-4 text-emerald-500/50 shrink-0 mt-0.5 group-hover/item:text-emerald-400 transition-colors" />
                <span className="text-sm text-zinc-400 leading-relaxed group-hover/item:text-zinc-200 transition-colors">{opp}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="relative mt-10 p-5 bg-gradient-to-r from-blue-500/10 to-transparent border border-blue-500/20 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
            <Target className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-blue-400/80 mb-1 font-mono">التصنيف التسويقي</div>
            <div className="text-sm font-bold text-blue-100">{analysis.premiumLevel}</div>
          </div>
        </div>
        <div className="flex gap-2">
          {analysis.colors.slice(0, 4).map((c, i) => (
            <span key={i} className="px-3 py-1.5 bg-[#000000] border border-white/10 text-[11px] rounded-lg text-zinc-300 shadow-inner">{c}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
