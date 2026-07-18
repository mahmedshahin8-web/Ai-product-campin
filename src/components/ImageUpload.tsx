import React, { useCallback, useState } from 'react';
import { UploadCloud, Sparkles, ImagePlus } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface ImageUploadProps {
  onImageSelected: (base64: string) => void;
  isLoading: boolean;
}

export function ImageUpload({ onImageSelected, isLoading }: ImageUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = (file: File) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPreview(result);
      onImageSelected(result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto mt-20"
    >
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-white/10 text-xs font-bold mb-8 text-zinc-400 font-mono uppercase tracking-widest shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-zinc-300" />
          AI Creative OS
        </div>
        <h1 className="text-5xl md:text-6xl font-black mb-6 text-white tracking-tight leading-tight">
          ستوديو الإبداع
        </h1>
        <p className="text-lg text-zinc-400 max-w-md mx-auto leading-relaxed">
          ارفع صورة منتجك وشوف فريق الذكاء الاصطناعي بيبني حملتك الإعلانية بالكامل في ثواني معدودة وبجودة احترافية.
        </p>
      </div>

      <div
        className={cn(
          "relative group overflow-hidden rounded-[2rem] border transition-all duration-500 ease-out cursor-pointer shadow-2xl",
          dragActive 
            ? "border-white/30 bg-white/5 scale-[1.02]" 
            : "border-white/10 hover:border-white/20 bg-[#050505] hover:bg-[#0a0a0a]",
          preview ? "p-3" : "p-20"
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept="image/*"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          onChange={(e) => e.target.files && handleFile(e.target.files[0])}
          disabled={isLoading}
        />
        
        {preview ? (
          <div className="relative aspect-square md:aspect-video w-full rounded-[1.5rem] overflow-hidden bg-black/50 border border-white/5">
            <img 
              src={preview} 
              alt="Product preview" 
              className={cn(
                "object-cover w-full h-full transition-all duration-1000",
                isLoading && "scale-105 blur-md opacity-40 grayscale"
              )} 
            />
            
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-20 h-20 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-inner group-hover:bg-white group-hover:text-black text-zinc-400">
              <ImagePlus className="w-8 h-8 transition-colors" />
            </div>
            <div>
              <p className="text-lg font-bold mb-2 text-zinc-200 group-hover:text-white transition-colors">اسحب الصورة أو اضغط للرفع</p>
              <p className="text-sm text-zinc-500 font-mono tracking-wide">JPG, PNG, WEBP</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
