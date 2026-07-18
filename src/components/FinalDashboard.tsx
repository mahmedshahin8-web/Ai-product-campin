import React, { useState } from 'react';
import { FinalAssets, CampaignIdea, ProductAnalysis } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, Check, Download, Share2, Image as ImageIcon, MessageSquare, Video, Star, BarChart, ChevronDown, CheckCircle2, Play, Users, Target, Layout, PenTool, Sparkles, MonitorSmartphone } from 'lucide-react';
import { cn } from '../lib/utils';
import JSZip from 'jszip';

interface Props {
  assets: FinalAssets;
  originalImage: string;
  selectedIdea: CampaignIdea;
  analysis: ProductAnalysis;
}

export function FinalDashboard({ assets, originalImage, selectedIdea, analysis }: Props) {
  const [isApproved, setIsApproved] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleExportTxt = async () => {
    try {
      const zip = new JSZip();
      
      // JSON
      const json = JSON.stringify(assets, null, 2);
      zip.file("Campaign/Final Delivery/campaign-data.json", json);
      
      // Markdown
      const markdown = `# ${assets.coverPage.campaignName}
## ${assets.coverPage.campaignIdea}
Date: ${assets.coverPage.date}

### Quick Summary
${assets.quickSummary.ideaExplanation}

### Marketing Strategy
- Objective: ${assets.marketingStrategy.objective}
- Selling Angle: ${assets.marketingStrategy.sellingAngle}
- Message: ${assets.marketingStrategy.message}

### Target Audience
- Age: ${assets.targetAudienceAnalysis.age}
- Gender: ${assets.targetAudienceAnalysis.gender}
- Interests: ${assets.targetAudienceAnalysis.interests.join(', ')}

### Social Media
- Facebook: ${assets.socialMediaContent.facebookPost}
- Instagram: ${assets.socialMediaContent.instagramCaption}
`;
      zip.file("Campaign/Presentation/Campaign_Summary.md", markdown);
      
      // TXT
      zip.file("Campaign/Copywriting/Social_Media_Copy.txt", `Facebook:
${assets.socialMediaContent.facebookPost}

Instagram:
${assets.socialMediaContent.instagramCaption}`);
      zip.file("Campaign/Prompts/AI_Prompts.txt", JSON.stringify(assets.prompts, null, 2));
      
      // Image
      if (originalImage) {
        const base64Data = originalImage.replace(/^data:image\/(png|jpg|jpeg);base64,/, "");
        zip.file("Campaign/Product Images/original-product.jpg", base64Data, {base64: true});
      }

      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Client_Delivery_Package.zip';
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Export failed", err);
    }
  };

  if (!isApproved) {
    return (
      <div className="flex flex-col min-h-[85vh] border border-white/10 rounded-[2rem] overflow-hidden bg-[#000000] shadow-[0_0_50px_rgba(255,255,255,0.03)] font-sans text-right" dir="rtl">
        <div className="flex-1 overflow-y-auto p-8 lg:p-12 relative">
          <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none" />
          
          <div className="max-w-4xl mx-auto space-y-12 relative">
            <div className="text-center space-y-4">
              <span className="px-4 py-1.5 bg-indigo-500/10 text-indigo-400 text-sm font-bold uppercase tracking-widest rounded-full border border-indigo-500/20">Client Approval Mode</span>
              <h1 className="text-4xl md:text-5xl font-black text-white">ملخص اعتماد العميل</h1>
              <p className="text-xl text-zinc-400 max-w-2xl mx-auto">{assets.clientApprovalSummary.executiveSummary}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#050505] p-8 rounded-3xl border border-white/10">
                <Target className="w-8 h-8 text-rose-400 mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">هدف الحملة</h3>
                <p className="text-zinc-400 leading-relaxed">{assets.clientApprovalSummary.campaignObjective}</p>
              </div>
              <div className="bg-[#050505] p-8 rounded-3xl border border-white/10">
                <Sparkles className="w-8 h-8 text-amber-400 mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">سبب اختيار الاستراتيجية</h3>
                <p className="text-zinc-400 leading-relaxed">{assets.clientApprovalSummary.whyStrategySelected}</p>
              </div>
              <div className="bg-[#050505] p-8 rounded-3xl border border-white/10">
                <BarChart className="w-8 h-8 text-emerald-400 mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">النتائج التسويقية المتوقعة</h3>
                <p className="text-zinc-400 leading-relaxed">{assets.clientApprovalSummary.expectedMarketingResults}</p>
              </div>
              <div className="bg-[#050505] p-8 rounded-3xl border border-white/10">
                <Users className="w-8 h-8 text-blue-400 mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">تأثير العميل</h3>
                <p className="text-zinc-400 leading-relaxed">{assets.clientApprovalSummary.expectedCustomerImpact}</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-500/10 to-blue-500/10 p-8 rounded-3xl border border-indigo-500/20 text-center space-y-6">
              <h3 className="text-2xl font-bold text-white">الخطوات القادمة</h3>
              <p className="text-indigo-200">{assets.clientApprovalSummary.recommendedNextSteps}</p>
              
              <button 
                onClick={() => setIsApproved(true)}
                className="mx-auto flex items-center gap-3 px-8 py-4 bg-white text-black hover:bg-zinc-200 text-lg font-bold rounded-2xl transition-all shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:scale-105"
              >
                <CheckCircle2 className="w-6 h-6" />
                جاهز لاعتماد العميل وتوليد الملفات
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[85vh] min-h-[600px] border border-white/10 rounded-[2rem] overflow-hidden bg-[#000000] shadow-[0_0_50px_rgba(255,255,255,0.03)] font-sans text-right" dir="rtl">
      {/* Top Navbar */}
      <nav className="h-16 border-b border-white/10 px-6 flex items-center justify-between bg-[#050505] shrink-0 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white tracking-wide">Creative Pitch Deck</span>
        </div>
        <div className="flex gap-3">
          <button onClick={handleExportTxt} className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-white text-xs font-bold rounded-xl transition-all">
            <Download className="w-3.5 h-3.5" />
            Export Package
          </button>
          <button onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2 bg-white text-black hover:bg-zinc-200 text-xs font-bold rounded-xl transition-all">
            <Share2 className="w-3.5 h-3.5" />
            PDF
          </button>
        </div>
      </nav>

      <div className="flex-1 overflow-y-auto pb-24 scroll-smooth">
        <div className="max-w-5xl mx-auto space-y-24 px-8 py-12">
          
          {/* 1. Cover Page */}
          <section className="min-h-[70vh] flex flex-col justify-center items-center text-center space-y-8 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 via-transparent to-transparent blur-3xl -z-10" />
            <img src={originalImage} alt="Product" className="w-48 h-48 object-cover rounded-3xl shadow-2xl border border-white/10" />
            <div className="space-y-4">
              <span className="px-4 py-1.5 bg-white/5 text-zinc-400 text-sm font-bold uppercase tracking-widest rounded-full border border-white/10 inline-block">{assets.coverPage.date}</span>
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight">{assets.coverPage.campaignName}</h1>
              <p className="text-2xl text-indigo-400 font-bold">{assets.coverPage.campaignIdea}</p>
            </div>
          </section>

          {/* 2. Quick Summary */}
          <section className="bg-[#050505] p-10 rounded-[3rem] border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/20 blur-[100px]" />
            <h2 className="text-3xl font-black text-white mb-6">ملخص الحملة</h2>
            <p className="text-xl text-zinc-300 leading-relaxed mb-8">{assets.quickSummary.ideaExplanation}</p>
            <div className="p-6 bg-amber-500/10 border border-amber-500/20 rounded-2xl">
              <h4 className="text-amber-400 font-bold mb-2">ليه الفكرة دي قوية؟</h4>
              <p className="text-amber-100/80">{assets.quickSummary.whyItsStrong}</p>
            </div>
          </section>

          
          {/* 3. Product Analysis */}
          <section className="space-y-8">
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-amber-500" />
              تحليل المنتج
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#050505] p-6 rounded-3xl border border-white/10">
                <span className="text-sm text-zinc-500 font-bold uppercase tracking-widest block mb-4">المزايا التنافسية</span>
                <ul className="space-y-2">
                  {analysis.competitiveAdvantages.map((f, i) => (
                    <li key={i} className="text-zinc-300 text-sm flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#050505] p-6 rounded-3xl border border-white/10">
                <span className="text-sm text-zinc-500 font-bold uppercase tracking-widest block mb-4">الجاذبية العاطفية</span>
                <p className="text-zinc-300 text-sm leading-relaxed">{analysis.emotionalAppeal}</p>
                <span className="text-sm text-zinc-500 font-bold uppercase tracking-widest block mt-6 mb-4">شخصية البراند</span>
                <p className="text-zinc-300 text-sm leading-relaxed">{analysis.brandPersonality}</p>
              </div>
            </div>
          </section>
          {/* 4. Target Audience */}
          <section className="space-y-8">
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
              <Users className="w-8 h-8 text-blue-500" />
              تحليل العميل المستهدف
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#050505] p-6 rounded-3xl border border-white/10">
                <span className="text-sm text-zinc-500 font-bold uppercase tracking-widest">الديموغرافيا</span>
                <div className="mt-4 space-y-4">
                  <div><span className="text-zinc-400 text-sm">العمر:</span> <span className="text-white font-bold block">{assets.targetAudienceAnalysis.age}</span></div>
                  <div><span className="text-zinc-400 text-sm">النوع:</span> <span className="text-white font-bold block">{assets.targetAudienceAnalysis.gender}</span></div>
                  <div><span className="text-zinc-400 text-sm">مستوى الدخل:</span> <span className="text-white font-bold block">{assets.targetAudienceAnalysis.incomeLevel}</span></div>
                </div>
              </div>
              <div className="bg-[#050505] p-6 rounded-3xl border border-white/10 md:col-span-2">
                <span className="text-sm text-zinc-500 font-bold uppercase tracking-widest">السيكولوجيا</span>
                <div className="mt-4 grid grid-cols-2 gap-6">
                  <div>
                    <span className="text-zinc-400 text-sm block mb-2">الاهتمامات</span>
                    <ul className="space-y-1">
                      {assets.targetAudienceAnalysis.interests.map((i, idx) => <li key={idx} className="text-white text-sm">• {i}</li>)}
                    </ul>
                  </div>
                  <div>
                    <span className="text-zinc-400 text-sm block mb-2">المشاكل والاحتياجات</span>
                    <ul className="space-y-1">
                      {assets.targetAudienceAnalysis.problems.map((p, idx) => <li key={idx} className="text-rose-400 text-sm">• {p}</li>)}
                    </ul>
                  </div>
                  <div className="col-span-2 p-4 bg-zinc-900 rounded-2xl">
                    <span className="text-zinc-400 text-sm block mb-1">الدافع للشراء</span>
                    <span className="text-emerald-400 font-bold">{assets.targetAudienceAnalysis.reasonToBuy}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. Marketing Strategy */}
          <section className="space-y-8">
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
              <Target className="w-8 h-8 text-rose-500" />
              استراتيجية التسويق
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-8 bg-rose-500/5 border border-rose-500/20 rounded-3xl">
                <h4 className="text-rose-400 font-bold mb-2">زاوية البيع (Selling Angle)</h4>
                <p className="text-white text-lg">{assets.marketingStrategy.sellingAngle}</p>
              </div>
              <div className="p-8 bg-indigo-500/5 border border-indigo-500/20 rounded-3xl">
                <h4 className="text-indigo-400 font-bold mb-2">الرسالة الأساسية</h4>
                <p className="text-white text-lg">{assets.marketingStrategy.message}</p>
              </div>
            </div>
          </section>

          {/* 6. Visual Identity */}
          <section className="space-y-8">
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
              <PenTool className="w-8 h-8 text-emerald-500" />
              الهوية البصرية
            </h2>
            <div className="bg-[#050505] border border-white/10 rounded-[2rem] p-8">
              <div className="flex gap-4 mb-8">
                {assets.visualIdentity.colors.map((c, i) => (
                  <div key={i} className="flex-1 h-16 rounded-xl border border-white/10 flex items-end p-2" style={{ backgroundColor: c }}>
                    <span className="text-[10px] font-mono bg-black/50 px-1.5 py-0.5 rounded text-white backdrop-blur-md">{c}</span>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
                <div><span className="text-zinc-500 block">أسلوب التصوير</span><span className="text-white font-bold">{assets.visualIdentity.photographyStyle}</span></div>
                <div><span className="text-zinc-500 block">الإضاءة</span><span className="text-white font-bold">{assets.visualIdentity.lighting}</span></div>
                <div><span className="text-zinc-500 block">الخطوط</span><span className="text-white font-bold">{assets.visualIdentity.typography}</span></div>
                <div><span className="text-zinc-500 block">العناصر الجرافيكية</span><span className="text-white font-bold">{assets.visualIdentity.graphicElements}</span></div>
              </div>
            </div>
          </section>

          {/* 7. Four Scenes */}
          <section className="space-y-8">
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
              <Layout className="w-8 h-8 text-purple-500" />
              المشاهد الأربعة (Storytelling)
            </h2>
            <div className="space-y-12">
              {assets.fourScenes.map((scene, i) => (
                <div key={i} className="bg-[#050505] border border-white/10 rounded-[2rem] overflow-hidden flex flex-col md:flex-row group">
                  <div className="md:w-1/3 bg-zinc-900 p-8 flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="text-6xl font-black text-white/5 absolute -top-4 -right-4">0{i+1}</span>
                    <h3 className="text-2xl font-black text-white mb-4 relative z-10">{scene.headline}</h3>
                    <div className="bg-black/50 p-4 rounded-xl border border-white/5 relative z-10">
                      <span className="text-xs text-purple-400 font-bold block mb-1">النص على الصورة</span>
                      <p className="text-white font-medium">"{scene.textOnImage}"</p>
                    </div>
                  </div>
                  <div className="md:w-2/3 p-8 grid grid-cols-2 gap-6">
                    <div><span className="text-xs text-zinc-500 block">الهدف من المشهد</span><p className="text-sm text-zinc-300">{scene.sceneObjective}</p></div>
                    <div><span className="text-xs text-zinc-500 block">الحالة الشعورية</span><p className="text-sm text-zinc-300">{scene.emotionalState}</p></div>
                    <div><span className="text-xs text-zinc-500 block">الكاميرا والإضاءة</span><p className="text-sm text-zinc-300">{scene.cameraAngle} - {scene.lighting}</p></div>
                    <div><span className="text-xs text-zinc-500 block">البرومبت (للتوليد)</span><p className="text-[10px] text-zinc-400 font-mono" dir="ltr">{scene.sceneImagePrompt}</p></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 8. Prompts */}
          <section className="space-y-8">
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
              <ImageIcon className="w-8 h-8 text-cyan-500" />
              برومبتات التوليد الفني
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(assets.prompts).map(([ai, prompt]) => (
                <div key={ai} className="bg-[#050505] border border-white/10 rounded-2xl p-5 relative group">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">{ai}</h4>
                  <div className="text-xs font-mono text-zinc-400 line-clamp-3" dir="ltr">{prompt}</div>
                  <button onClick={() => copyToClipboard(prompt as string, ai)} className="absolute top-4 right-4 p-2 bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors">
                    {copied === ai ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-zinc-400" />}
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* 9. Social Media */}
          <section className="space-y-8">
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
              <MessageSquare className="w-8 h-8 text-blue-400" />
              محتوى السوشيال ميديا
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#050505] p-6 rounded-3xl border border-white/10">
                <span className="text-xs font-bold text-blue-500 mb-2 block">فيسبوك</span>
                <p className="text-sm text-zinc-300 whitespace-pre-wrap">{assets.socialMediaContent.facebookPost}</p>
              </div>
              <div className="bg-[#050505] p-6 rounded-3xl border border-white/10">
                <span className="text-xs font-bold text-pink-500 mb-2 block">إنستجرام</span>
                <p className="text-sm text-zinc-300 whitespace-pre-wrap">{assets.socialMediaContent.instagramCaption}</p>
              </div>
              <div className="bg-[#050505] p-6 rounded-3xl border border-white/10 md:col-span-2">
                <span className="text-xs font-bold text-purple-500 mb-2 block">كاروسيل</span>
                <div className="space-y-2">
                  {assets.socialMediaContent.carouselText.map((t, i) => (
                    <div key={i} className="p-3 bg-zinc-900 rounded-xl text-sm text-zinc-300"><span className="text-purple-400 font-bold mr-2">{i+1}.</span>{t}</div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          
          {/* 10. Ad Plan */}
          <section className="space-y-8">
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
              <Target className="w-8 h-8 text-amber-500" />
              خطة الإعلان (Media Buying)
            </h2>
            <div className="bg-[#050505] p-8 rounded-[2rem] border border-white/10 space-y-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div><span className="text-xs text-zinc-500 block">نوع الحملة</span><span className="text-sm font-bold text-white">{assets.adPlan.campaignType}</span></div>
                <div><span className="text-xs text-zinc-500 block">الهدف</span><span className="text-sm font-bold text-white">{assets.adPlan.campaignGoal}</span></div>
                <div><span className="text-xs text-zinc-500 block">الميزانية المقترحة</span><span className="text-sm font-bold text-emerald-400">{assets.adPlan.suggestedBudget}</span></div>
                <div><span className="text-xs text-zinc-500 block">المدة</span><span className="text-sm font-bold text-white">{assets.adPlan.duration}</span></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/10">
                <div>
                  <h4 className="text-white font-bold mb-4">الاستهداف (Targeting)</h4>
                  <ul className="space-y-2 text-sm text-zinc-300">
                    <li><strong className="text-zinc-500 mr-2">العمر:</strong>{assets.adPlan.age}</li>
                    <li><strong className="text-zinc-500 mr-2">النوع:</strong>{assets.adPlan.gender}</li>
                    <li><strong className="text-zinc-500 mr-2">المناطق:</strong>{assets.adPlan.locations.join('، ')}</li>
                    <li><strong className="text-zinc-500 mr-2">الاهتمامات:</strong>{assets.adPlan.interests.join('، ')}</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-4">نصائح التحسين (Optimization)</h4>
                  <ul className="space-y-2">
                    {assets.adPlan.optimizationTips.map((tip, i) => (
                      <li key={i} className="text-sm text-zinc-300 flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* 11. Video Production */}
          <section className="space-y-8">
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
              <Video className="w-8 h-8 text-rose-500" />
              إنتاج الفيديو
            </h2>
            <div className="bg-[#050505] border border-white/10 rounded-[2rem] p-8 space-y-8">
              <div>
                <h4 className="text-white font-bold mb-4">الستوري بورد</h4>
                <div className="grid gap-3">
                  {assets.videoProduction.storyboard.map((s, i) => (
                    <div key={i} className="flex gap-4 items-center p-3 bg-zinc-900 rounded-xl">
                      <span className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold text-sm shrink-0">{i+1}</span>
                      <p className="text-sm text-zinc-300">{s}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div><span className="text-xs text-zinc-500 block">الكاميرا</span><span className="text-sm text-white">{assets.videoProduction.cameraMovement}</span></div>
                <div><span className="text-xs text-zinc-500 block">الموسيقى</span><span className="text-sm text-white">{assets.videoProduction.musicStyle}</span></div>
                <div className="col-span-2"><span className="text-xs text-zinc-500 block">التعليق الصوتي</span><span className="text-sm text-white">{assets.videoProduction.voiceOver}</span></div>
              </div>
            </div>
          </section>

          {/* 12. Evaluation Dashboard */}
          <section className="space-y-8">
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
              <BarChart className="w-8 h-8 text-emerald-400" />
              تقييم الحملة
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'الإبداع', val: assets.campaignEvaluation.creativity },
                { label: 'الفخامة', val: assets.campaignEvaluation.luxury },
                { label: 'التأثير البصري', val: assets.campaignEvaluation.visualImpact },
                { label: 'القوة التسويقية', val: assets.campaignEvaluation.marketing },
                { label: 'سهولة التذكر', val: assets.campaignEvaluation.memorability },
                { label: 'قوة البراند', val: assets.campaignEvaluation.brandPower },
                { label: 'الانتشار المتوقع', val: assets.campaignEvaluation.viralityPotential },
                { label: 'نية الشراء', val: assets.campaignEvaluation.purchaseIntent },
              ].map((stat, i) => (
                <div key={i} className="bg-[#050505] border border-white/10 p-6 rounded-3xl flex flex-col items-center justify-center gap-2">
                  <span className="text-xs text-zinc-500 font-bold">{stat.label}</span>
                  <span className="text-4xl font-black text-emerald-400">{stat.val}%</span>
                </div>
              ))}
            </div>
          </section>

          {/* 13. CD Recommendations */}
          <section className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 p-10 rounded-[3rem]">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                <Star className="w-8 h-8 text-indigo-400" />
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">توصيات المدير الإبداعي</h3>
                <p className="text-lg text-indigo-200 leading-relaxed">{assets.creativeDirectorRecommendations.expectedResults}</p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
