import React, { useState } from 'react';
import { ImageUpload } from './components/ImageUpload';
import { ProductAnalysisCard } from './components/ProductAnalysisCard';
import { Questionnaire } from './components/Questionnaire';
import { MarketingStrategyView } from './components/MarketingStrategyView';
import { CampaignIdeas } from './components/CampaignIdeas';
import { FinalDashboard } from './components/FinalDashboard';
import { SettingsModal } from './components/SettingsModal';
import { PromptOptimizerUI } from './components/PromptOptimizerUI';
import { useSettings } from './contexts/SettingsContext';
import { AIWorkflowProgress } from './components/AIWorkflowProgress';
import { AIProgressState } from './lib/ai/orchestrator';
import { AIOrchestrator } from './lib/ai/orchestrator';
import { ProductAnalysis, ProductProfile, QuestionnaireAnswers, MarketingStrategy, BrandProfile, CampaignIdea, FinalAssets } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCcw, AlertCircle, X, Sparkles, Settings2, Wand2 } from 'lucide-react';
import { BrandDNAView } from './components/BrandDNAView';
import { BrandLibrary } from './components/BrandLibrary';
import { ProductLibraryView } from './components/ProductLibraryView';

type AppState = 'upload' | 'analysis' | 'brand' | 'strategy' | 'ideas' | 'final';
type AppView = 'creative' | 'optimizer' | 'library' | 'product_library';

export default function App() {
  const { settings } = useSettings();
  const [appView, setAppView] = useState<AppView>('creative');
  const [appState, setAppState] = useState<AppState>('upload');
  const [isLoading, setIsLoading] = useState(false);
  const [progressState, setProgressState] = useState<AIProgressState | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [productProfile, setProductProfile] = useState<ProductProfile | null>(null);
  const [analysis, setAnalysis] = useState<ProductAnalysis | null>(null);
  const [answers, setAnswers] = useState<QuestionnaireAnswers | null>(null);
  const [brandProfile, setBrandProfile] = useState<BrandProfile | null>(null);
  const [strategy, setStrategy] = useState<MarketingStrategy | null>(null);
  const [ideas, setIdeas] = useState<CampaignIdea[]>([]);
  const [selectedIdea, setSelectedIdea] = useState<CampaignIdea | null>(null);
  const [finalAssets, setFinalAssets] = useState<FinalAssets | null>(null);

  const handleImageUpload = async (base64: string) => {
    setImageBase64(base64);
    setIsLoading(true);
    setError(null);
    try {
      const storedProductsStr = localStorage.getItem('product_library');
      let productLibrary: ProductProfile[] = storedProductsStr ? JSON.parse(storedProductsStr) : [];
      let foundProduct = productLibrary.find(p => p.imageBase64 === base64);

      if (foundProduct) {
        setProductProfile(foundProduct);
        setAnalysis(foundProduct.analysis);
      } else {
        const data = await AIOrchestrator.executeProductIntelligence(settings, base64, setProgressState);
        productLibrary.push(data);
        localStorage.setItem('product_library', JSON.stringify(productLibrary));
        setProductProfile(data);
        setAnalysis(data.analysis);
      }
      setAppState('analysis');
    } catch (err: any) {
      setError(err.message || 'Failed to connect to the local AI engine.');
    } finally {
      setIsLoading(false);
      setProgressState(null);
    }
  };

  const handleQuestionnaireSubmit = async (submittedAnswers: QuestionnaireAnswers) => {
    setAnswers(submittedAnswers);
    setIsLoading(true);
    setError(null);
    try {
      const storedBrandsStr = localStorage.getItem('brand_dnas');
      let existingBrands: BrandProfile[] = storedBrandsStr ? JSON.parse(storedBrandsStr) : [];
      let foundBrand = existingBrands.find(b => b.name.toLowerCase() === submittedAnswers.brandName.toLowerCase());
      
      let finalBrandProfile = foundBrand;
      if (!finalBrandProfile) {
        finalBrandProfile = await AIOrchestrator.executeBrandIntelligence(settings, analysis!, submittedAnswers, setProgressState);
        existingBrands.push(finalBrandProfile);
        localStorage.setItem('brand_dnas', JSON.stringify(existingBrands));
      }
      
      setBrandProfile(finalBrandProfile);
      setAppState('brand');
    } catch (err: any) {
      setError(err.message || 'Failed to generate brand DNA.');
    } finally {
      setIsLoading(false);
      setProgressState(null);
    }
  };

  const handleBrandContinue = async () => {
    if (!brandProfile || !answers || !analysis) return;
    setIsLoading(true);
    setError(null);
    try {
      const generatedStrategy = await AIOrchestrator.executeMarketingStrategy(settings, analysis, answers, brandProfile, setProgressState);
      setStrategy(generatedStrategy);
      setAppState('strategy');
    } catch (err: any) {
      setError(err.message || 'Failed to generate marketing strategy.');
    } finally {
      setIsLoading(false);
      setProgressState(null);
    }
  };

  const handleStrategyContinue = async () => {
    if (!strategy || !answers || !analysis || !brandProfile) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await AIOrchestrator.executeCreativeExploration(settings, analysis, answers, strategy, brandProfile, setProgressState);
      setIdeas(data);
      setAppState('ideas');
    } catch (err: any) {
      setError(err.message || 'Failed to explore creative ideas.');
    } finally {
      setIsLoading(false);
      setProgressState(null);
    }
  };

  const handleIdeaSelect = async (idea: CampaignIdea) => {
    setSelectedIdea(idea);
    setIsLoading(true);
    setError(null);
    try {
      const data = await AIOrchestrator.executeFinalProduction(settings, analysis!, answers!, strategy!, brandProfile!, idea, setProgressState);
      setFinalAssets(data);
      setAppState('final');
    } catch (err: any) {
      setError(err.message || 'Failed to generate final production assets.');
    } finally {
      setIsLoading(false);
      setProgressState(null);
    }
  };

  const resetApp = () => {
    if (isLoading) return;
    setAppState('upload');
    setImageBase64(null);
    setProductProfile(null);
    setAnalysis(null);
    setAnswers(null);
    setStrategy(null);
    setIdeas([]);
    setSelectedIdea(null);
    setFinalAssets(null);
    setError(null);
  };

  return (
    <div className="min-h-screen font-sans bg-background text-foreground pb-24 selection:bg-indigo-500/30 selection:text-white">
      <header className="h-16 border-b border-white/5 bg-[#000000]/80 backdrop-blur-xl flex items-center justify-between px-6 md:px-10 sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4 cursor-pointer group" onClick={resetApp}>
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-black group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </div>
            <h1 className="text-lg font-bold tracking-tight flex items-center gap-2 text-zinc-100 hidden sm:flex">
              Creative OS
              <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 text-[10px] uppercase tracking-widest font-mono rounded-md border border-indigo-500/20">Pro</span>
            </h1>
          </div>

          <div className="flex items-center gap-2 bg-white/5 p-1 rounded-lg border border-white/10">
            <button
              onClick={() => setAppView('creative')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors flex items-center gap-2 ${appView === 'creative' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Campaign OS
            </button>
            <button
              onClick={() => setAppView('optimizer')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors flex items-center gap-2 ${appView === 'optimizer' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <Wand2 className="w-3.5 h-3.5" />
              Prompt Engine
            </button>
            <button
              onClick={() => setAppView('library')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors flex items-center gap-2 ${appView === 'library' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <Settings2 className="w-3.5 h-3.5" />
              Brand Library
            </button>
            <button
              onClick={() => setAppView('product_library')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors flex items-center gap-2 ${appView === 'product_library' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <Settings2 className="w-3.5 h-3.5" />
              Product Library
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          {appView === 'creative' && appState !== 'upload' && (
            <button 
              onClick={resetApp} 
              disabled={isLoading}
              className="flex items-center gap-2 text-xs font-medium text-zinc-500 hover:text-zinc-200 transition-colors disabled:opacity-50"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              إنشاء مشروع جديد
            </button>
          )}
          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <Settings2 className="w-4 h-4" />
          </button>
        </div>
      </header>

      
      {isLoading && <AIWorkflowProgress state={progressState || { stage: 'تهيئة النظام...', agent: 'المدير التنفيذي', model: 'Auto' }} error={error} />}
      <main className="max-w-7xl mx-auto px-6 md:px-10 pt-16">

        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10, scale: 0.98 }} 
              animate={{ opacity: 1, y: 0, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.98 }}
              className="mb-8 p-4 bg-red-500/10 text-red-400 border border-red-500/20 rounded-2xl flex items-start gap-3 shadow-lg"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-bold text-sm mb-1">حدث خطأ في محرك الذكاء الاصطناعي</h3>
                <p className="text-sm opacity-90">{error}</p>
                <p className="text-xs opacity-70 mt-2 font-mono">تأكد من إعداد المفاتيح الخاصة بالذكاء الاصطناعي بشكل صحيح.</p>
              </div>
              <button onClick={() => setError(null)} className="p-1.5 hover:bg-red-500/20 rounded-md transition-colors">
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {appView === 'library' ? (
          <motion.div
            key="library-view"
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(8px)" }}
            transition={{ duration: 0.4 }}
          >
            <BrandLibrary />
          </motion.div>
        ) : appView === 'product_library' ? (
          <motion.div
            key="product-library-view"
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(8px)" }}
            transition={{ duration: 0.4 }}
          >
            <ProductLibraryView />
          </motion.div>
        ) : appView === 'optimizer' ? (
          <motion.div
            key="optimizer-view"
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(8px)" }}
            transition={{ duration: 0.4 }}
          >
            <PromptOptimizerUI />
          </motion.div>
        ) : (
          <AnimatePresence mode="wait">
            {appState === 'upload' && (
              <motion.div key="upload" exit={{ opacity: 0, y: -20, filter: "blur(8px)" }} transition={{ duration: 0.4 }}>
                <ImageUpload onImageSelected={handleImageUpload} isLoading={isLoading} />
              </motion.div>
            )}
            {appState === 'analysis' && analysis && (
              <motion.div key="analysis" exit={{ opacity: 0, y: -20, filter: "blur(8px)" }} transition={{ duration: 0.4 }} className="space-y-12">
                <div className="flex flex-col lg:flex-row gap-10">
                  <div className="w-full lg:w-1/3">
                    <div className="sticky top-28 relative group">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 rounded-[2rem] pointer-events-none"></div>
                      <div className="absolute bottom-5 right-5 z-20 px-3 py-1.5 bg-black/80 backdrop-blur-md rounded-xl text-xs font-bold text-zinc-300 border border-white/10 uppercase tracking-widest shadow-xl">
                        الصورة الأصلية
                      </div>
                      <img src={imageBase64!} alt="Product" className="w-full rounded-[2rem] object-cover aspect-square shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-white/10" />
                    </div>
                  </div>
                  <div className="w-full lg:w-2/3 space-y-10">
                    <ProductAnalysisCard analysis={analysis} />
                    <Questionnaire onSubmit={handleQuestionnaireSubmit} isLoading={isLoading} />
                  </div>
                </div>
              </motion.div>
            )}
            {appState === 'brand' && brandProfile && (
              <motion.div key="brand" exit={{ opacity: 0, y: -20, filter: "blur(8px)" }} transition={{ duration: 0.4 }}>
                <BrandDNAView brandProfile={brandProfile} onContinue={handleBrandContinue} isLoading={isLoading} />
              </motion.div>
            )}
            {appState === 'strategy' && strategy && (
              <motion.div key="strategy" exit={{ opacity: 0, y: -20, filter: "blur(8px)" }} transition={{ duration: 0.4 }}>
                <MarketingStrategyView strategy={strategy} onContinue={handleStrategyContinue} isLoading={isLoading} />
              </motion.div>
            )}
            {appState === 'ideas' && (
              <motion.div key="ideas" exit={{ opacity: 0, y: -20, filter: "blur(8px)" }} transition={{ duration: 0.4 }}>
                <CampaignIdeas ideas={ideas} onSelect={handleIdeaSelect} isLoading={isLoading} />
              </motion.div>
            )}
            {appState === 'final' && finalAssets && (
              <motion.div key="final" exit={{ opacity: 0, y: -20, filter: "blur(8px)" }} transition={{ duration: 0.4 }}>
                <FinalDashboard assets={finalAssets} originalImage={imageBase64!} selectedIdea={selectedIdea!} analysis={analysis!} />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </main>

      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
}
