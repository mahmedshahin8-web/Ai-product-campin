import React, { useState, useEffect } from 'react';
import { QuestionnaireAnswers, BrandProfile } from '../types';
import { motion } from 'motion/react';
import { ArrowLeft, SlidersHorizontal, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

interface Props {
  onSubmit: (answers: QuestionnaireAnswers) => void;
  isLoading: boolean;
}

export function Questionnaire({ onSubmit, isLoading }: Props) {
  const [existingBrands, setExistingBrands] = useState<BrandProfile[]>([]);
  const [isNewBrand, setIsNewBrand] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('brand_dnas');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setExistingBrands(parsed);
        if (parsed.length > 0) {
          setIsNewBrand(false);
          setAnswers(prev => ({ ...prev, brandName: parsed[0].name }));
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const [answers, setAnswers] = useState<QuestionnaireAnswers>({
    brandName: '',
    targetMarket: 'مصر كلها',
    audienceType: 'شباب',
    campaignGoal: 'إطلاق منتج',
    platform: 'حملة شاملة',
    campaignType: 'حملة متكاملة (فيديو وصور)',
    season: 'طوال العام',
    gender: 'للجميع',
  });

  const handleChange = (field: keyof QuestionnaireAnswers, value: string) => {
    setAnswers(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answers.brandName.trim()) {
      alert("يرجى إدخال اسم العلامة التجارية");
      return;
    }
    onSubmit(answers);
  };

  const options = {
    targetMarket: ['مصر كلها', 'القاهرة', 'الساحل والجونة', 'الإسكندرية', 'الصعيد'],
    audienceType: ['شباب', 'عائلات', 'أطفال', 'رجال أعمال', 'طلاب'],
    campaignGoal: ['مبيعات', 'وعي بالعلامة', 'إطلاق منتج', 'عروض وخصومات', 'حملة بناء علامة تجارية', 'حملة إعادة استهداف'],
    platform: ['انستجرام', 'فيسبوك', 'تيك توك', 'سناب شات', 'مطبوعات', 'حملة شاملة'],
    campaignType: ['حملة متكاملة (فيديو وصور)', 'صورة واحدة', 'كاروسيل', 'ستوري', 'ريل', 'فيديو قصير', 'حملة موسمية'],
    season: ['الصيف', 'الشتاء', 'الربيع', 'الخريف', 'طوال العام', 'رمضان', 'الأعياد'],
    gender: ['للجميع', 'رجالي', 'حريمي'],
  };

  const labels: Record<keyof typeof options, string> = {
    targetMarket: 'السوق المستهدف',
    audienceType: 'نوع الجمهور',
    campaignGoal: 'هدف الإعلان',
    platform: 'المنصة',
    campaignType: 'نوع الحملة',
    season: 'الموسم',
    gender: 'الاستهداف',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#050505] text-zinc-100 rounded-[2rem] p-8 border border-white/10 shadow-2xl relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-blue-500/5 pointer-events-none transition-opacity duration-500 opacity-50 group-hover:opacity-100" />
      
      <div className="relative flex items-center gap-4 mb-8 pb-8 border-b border-white/10">
        <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center border border-white/5 shadow-inner">
          <SlidersHorizontal className="w-6 h-6 text-zinc-300" />
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">إعدادات الحملة</h2>
          <p className="text-sm text-zinc-400 mt-1">اختر تفاصيل الاستهداف لبناء أفكار متخصصة</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="relative space-y-10">
        <div className="space-y-8">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                العلامة التجارية (Brand)
              </label>
              {existingBrands.length > 0 && (
                <button
                  type="button"
                  onClick={() => setIsNewBrand(!isNewBrand)}
                  className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                >
                  {isNewBrand ? "اختيار علامة مسجلة" : <><Plus className="w-3 h-3" /> علامة جديدة</>}
                </button>
              )}
            </div>
            {isNewBrand ? (
              <input
                type="text"
                value={answers.brandName}
                onChange={(e) => handleChange('brandName', e.target.value)}
                placeholder="أدخل اسم العلامة التجارية الجديدة..."
                disabled={isLoading}
                className="w-full bg-[#0a0a0a] text-zinc-200 border border-white/10 focus:border-white/30 hover:border-white/20 rounded-xl px-4 py-3 text-sm outline-none transition-all duration-300 placeholder:text-zinc-600"
              />
            ) : (
              <select
                value={answers.brandName}
                onChange={(e) => handleChange('brandName', e.target.value)}
                disabled={isLoading}
                className="w-full bg-[#0a0a0a] text-zinc-200 border border-white/10 focus:border-white/30 hover:border-white/20 rounded-xl px-4 py-3 text-sm outline-none transition-all duration-300"
              >
                {existingBrands.map(b => (
                  <option key={b.id} value={b.name}>{b.name}</option>
                ))}
              </select>
            )}
          </div>
          {(Object.keys(options) as Array<keyof typeof options>).map((key) => (
            <div key={key} className="space-y-3">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                {labels[key]}
              </label>
              <div className="flex flex-wrap gap-2">
                {options[key].map(opt => (
                  <button
                    key={opt}
                    type="button"
                    disabled={isLoading}
                    onClick={() => handleChange(key, opt)}
                    className={cn(
                      "px-4 py-2 text-xs font-medium rounded-xl border transition-all duration-300 outline-none",
                      answers[key] === opt
                        ? "bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                        : "bg-[#0a0a0a] text-zinc-400 border-white/10 hover:border-white/30 hover:text-zinc-200"
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="pt-4 border-t border-white/10">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full relative overflow-hidden group bg-white text-black hover:bg-zinc-200 disabled:opacity-50 disabled:hover:bg-white transition-all rounded-xl h-14 font-bold text-base flex items-center justify-center gap-3 shadow-lg"
          >
            {isLoading ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                <span>جاري بناء الحملة...</span>
              </div>
            ) : (
              <>
                <span>ابني الحملة دلوقتي (12 فكرة)</span>
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
