import React, { useState, useEffect } from 'react';
import { BrandProfile } from '../types';
import { motion } from 'motion/react';
import { Settings2, Trash2 } from 'lucide-react';

export function BrandLibrary() {
  const [brands, setBrands] = useState<BrandProfile[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('brand_dnas');
    if (stored) {
      try {
        setBrands(JSON.parse(stored));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleDelete = (id: string) => {
    const newBrands = brands.filter(b => b.id !== id);
    setBrands(newBrands);
    localStorage.setItem('brand_dnas', JSON.stringify(newBrands));
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <div className="flex items-center gap-4 border-b border-white/10 pb-8">
        <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
          <Settings2 className="w-8 h-8 text-indigo-400" />
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tight">Brand Library</h1>
          <p className="text-zinc-400 mt-2">Manage your saved brand identities and DNA profiles.</p>
        </div>
      </div>

      {brands.length === 0 ? (
        <div className="bg-[#050505] border border-white/5 rounded-3xl p-12 text-center">
          <p className="text-zinc-500">No brands saved yet. Create a campaign to automatically generate a brand DNA.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map(brand => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#050505] border border-white/10 p-6 rounded-3xl relative group hover:border-indigo-500/30 transition-colors"
            >
              <button
                onClick={() => handleDelete(brand.id)}
                className="absolute top-4 right-4 p-2 bg-red-500/10 text-red-400 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500/20"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              
              <div className="mb-6">
                <h3 className="text-xl font-bold">{brand.name}</h3>
                <p className="text-xs text-zinc-500 mt-1">Created: {new Date(brand.createdAt).toLocaleDateString()}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">Personality</div>
                  <div className="text-sm text-zinc-300 truncate">{brand.brandDNA.brandPersonality}</div>
                </div>
                <div>
                  <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">Positioning</div>
                  <div className="text-sm text-zinc-300 truncate">{brand.brandDNA.brandPositioning}</div>
                </div>
                <div>
                  <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">Visual Identity</div>
                  <div className="text-sm text-zinc-300 truncate">{brand.brandDNA.visualIdentity}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
