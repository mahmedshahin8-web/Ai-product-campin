import React from 'react';
import { BrandProfile } from '../types';
import { motion } from 'motion/react';
import { ArrowLeft, Target, Fingerprint, Palette, MessageCircle, Star, DollarSign, Camera, Layout } from 'lucide-react';
import { cn } from '../lib/utils';

interface Props {
  brandProfile: BrandProfile;
  onContinue: () => void;
  isLoading: boolean;
}

export function BrandDNAView({ brandProfile, onContinue, isLoading }: Props) {
  const brandDNA = brandProfile.brandDNA;
  const sections = [
    {
      title: "الهوية والشخصية",
      icon: Fingerprint,
      items: [
        { label: "الشخصية", value: brandDNA.brandPersonality },
        { label: "الصوت", value: brandDNA.brandVoice },
        { label: "النموذج الأصلي (Archetype)", value: brandDNA.brandArchetype },
      ]
    },
    {
      title: "التمركز والسوق",
      icon: Target,
      items: [
        { label: "التمركز", value: brandDNA.brandPositioning },
        { label: "مستوى الفخامة", value: brandDNA.luxuryLevel },
        { label: "التسعير", value: brandDNA.pricePositioning },
      ]
    },
    {
      title: "التأثير العاطفي والأسلوب",
      icon: Star,
      items: [
        { label: "الهوية العاطفية", value: brandDNA.emotionalIdentity },
        { label: "أسلوب الحياة المستهدف", value: brandDNA.targetLifestyle },
        { label: "القيم", value: brandDNA.brandValues.join(" • ") },
      ]
    },
    {
      title: "الهوية البصرية",
      icon: Palette,
      items: [
        { label: "الهوية البصرية", value: brandDNA.visualIdentity },
        { label: "سيكولوجية الألوان", value: brandDNA.colorPsychology },
        { label: "الخطوط", value: brandDNA.typographyStyle },
      ]
    },
    {
      title: "التوجيه الفني",
      icon: Camera,
      items: [
        { label: "التصوير", value: brandDNA.photographyStyle },
        { label: "التوجيه الفني", value: brandDNA.artDirection },
        { label: "لغة التصميم", value: brandDNA.graphicDesignLanguage },
      ]
    },
    {
      title: "التواصل والعملاء",
      icon: MessageCircle,
      items: [
        { label: "نبرة السوشيال ميديا", value: brandDNA.socialMediaTone },
        { label: "توقعات العملاء", value: brandDNA.customerExpectations.join(" • ") },
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#050505] text-zinc-100 rounded-[2rem] p-8 border border-white/10 shadow-2xl space-y-8"
    >
      <div className="flex items-center justify-between pb-8 border-b border-white/10">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-white mb-2">محرك ذكاء العلامة التجارية (Brand DNA)</h2>
          <p className="text-sm text-zinc-400">تم استخراج هوية "{brandProfile.name}" - سيتم تطبيقها على جميع الحملات القادمة</p>
        </div>
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20">
          <Fingerprint className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-widest">Saved to Memory</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section, idx) => (
          <div key={idx} className="bg-[#0a0a0a] rounded-2xl p-6 border border-white/5 space-y-4 hover:border-indigo-500/30 transition-colors">
            <div className="flex items-center gap-3 text-indigo-400 mb-4">
              <section.icon className="w-5 h-5" />
              <h3 className="font-bold text-sm">{section.title}</h3>
            </div>
            <div className="space-y-4">
              {section.items.map((item, i) => (
                <div key={i} className="space-y-1">
                  <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">{item.label}</div>
                  <div className="text-sm text-zinc-300 leading-relaxed">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-8 border-t border-white/10">
        <button
          onClick={onContinue}
          disabled={isLoading}
          className="w-full relative overflow-hidden group bg-white text-black hover:bg-zinc-200 disabled:opacity-50 disabled:hover:bg-white transition-all rounded-xl h-14 font-bold text-base flex items-center justify-center gap-3 shadow-lg"
        >
          {isLoading ? (
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
              <span>جاري تحليل استراتيجية التسويق...</span>
            </div>
          ) : (
            <>
              <span>اعتماد الهوية والانتقال للاستراتيجية</span>
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}
