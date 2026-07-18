import React, { useState, useEffect } from 'react';
import { ProductProfile } from '../types';
import { motion } from 'motion/react';
import { Settings2, Trash2, Edit2, Save, X } from 'lucide-react';

export function ProductLibraryView() {
  const [products, setProducts] = useState<ProductProfile[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<ProductProfile>>({});

  useEffect(() => {
    const stored = localStorage.getItem('product_library');
    if (stored) {
      try {
        setProducts(JSON.parse(stored));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleDelete = (id: string) => {
    const newProducts = products.filter(p => p.id !== id);
    setProducts(newProducts);
    localStorage.setItem('product_library', JSON.stringify(newProducts));
  };

  const handleEdit = (product: ProductProfile) => {
    setEditingId(product.id);
    setEditForm(product);
  };

  const handleSave = () => {
    const newProducts = products.map(p => p.id === editingId ? { ...p, ...editForm } as ProductProfile : p);
    setProducts(newProducts);
    localStorage.setItem('product_library', JSON.stringify(newProducts));
    setEditingId(null);
  };

  const handleChange = (field: keyof ProductProfile, value: string) => {
    setEditForm(prev => {
      // If it's an array field, split by comma
      if (['variants', 'materials', 'features', 'benefits'].includes(field)) {
        return { ...prev, [field]: value.split(',').map(s => s.trim()).filter(Boolean) };
      }
      return { ...prev, [field]: value };
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <div className="flex items-center gap-4 border-b border-white/10 pb-8">
        <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
          <Settings2 className="w-8 h-8 text-indigo-400" />
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tight">Product Library</h1>
          <p className="text-zinc-400 mt-2">Manage your product intelligence profiles.</p>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="bg-[#050505] border border-white/5 rounded-3xl p-12 text-center">
          <p className="text-zinc-500">No products saved yet. Upload a product image to automatically generate a profile.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {products.map(product => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#050505] border border-white/10 p-6 rounded-3xl relative group hover:border-indigo-500/30 transition-colors flex flex-col md:flex-row gap-8"
            >
              <div className="w-full md:w-48 shrink-0">
                <img src={product.imageBase64} alt={product.name} className="w-full aspect-square object-cover rounded-2xl border border-white/10" />
              </div>
              
              <div className="flex-1 space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    {editingId === product.id ? (
                      <input 
                        type="text" 
                        value={editForm.name || ''} 
                        onChange={e => handleChange('name', e.target.value)}
                        className="bg-zinc-900 border border-white/10 rounded-lg px-3 py-1.5 text-xl font-bold w-full outline-none focus:border-indigo-500/50"
                      />
                    ) : (
                      <h3 className="text-2xl font-bold">{product.name}</h3>
                    )}
                    <p className="text-xs text-zinc-500 mt-1">Created: {new Date(product.createdAt).toLocaleDateString()}</p>
                  </div>
                  
                  <div className="flex gap-2">
                    {editingId === product.id ? (
                      <>
                        <button onClick={handleSave} className="p-2 bg-green-500/10 text-green-400 rounded-xl hover:bg-green-500/20">
                          <Save className="w-4 h-4" />
                        </button>
                        <button onClick={() => setEditingId(null)} className="p-2 bg-zinc-500/10 text-zinc-400 rounded-xl hover:bg-zinc-500/20">
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => handleEdit(product)} className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl hover:bg-indigo-500/20 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(product.id)} className="p-2 bg-red-500/10 text-red-400 rounded-xl hover:bg-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">Category</div>
                    {editingId === product.id ? (
                      <input type="text" value={editForm.category || ''} onChange={e => handleChange('category', e.target.value)} className="bg-zinc-900 border border-white/10 rounded-lg px-3 py-1.5 text-sm w-full outline-none focus:border-indigo-500/50" />
                    ) : (
                      <div className="text-sm text-zinc-300">{product.category}</div>
                    )}
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">Target Audience</div>
                    {editingId === product.id ? (
                      <input type="text" value={editForm.targetAudience || ''} onChange={e => handleChange('targetAudience', e.target.value)} className="bg-zinc-900 border border-white/10 rounded-lg px-3 py-1.5 text-sm w-full outline-none focus:border-indigo-500/50" />
                    ) : (
                      <div className="text-sm text-zinc-300">{product.targetAudience}</div>
                    )}
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">Materials (comma separated)</div>
                    {editingId === product.id ? (
                      <input type="text" value={editForm.materials?.join(', ') || ''} onChange={e => handleChange('materials', e.target.value)} className="bg-zinc-900 border border-white/10 rounded-lg px-3 py-1.5 text-sm w-full outline-none focus:border-indigo-500/50" />
                    ) : (
                      <div className="text-sm text-zinc-300">{product.materials?.join(' • ') || 'None'}</div>
                    )}
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">Features (comma separated)</div>
                    {editingId === product.id ? (
                      <input type="text" value={editForm.features?.join(', ') || ''} onChange={e => handleChange('features', e.target.value)} className="bg-zinc-900 border border-white/10 rounded-lg px-3 py-1.5 text-sm w-full outline-none focus:border-indigo-500/50" />
                    ) : (
                      <div className="text-sm text-zinc-300">{product.features?.join(' • ') || 'None'}</div>
                    )}
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">Benefits (comma separated)</div>
                    {editingId === product.id ? (
                      <input type="text" value={editForm.benefits?.join(', ') || ''} onChange={e => handleChange('benefits', e.target.value)} className="bg-zinc-900 border border-white/10 rounded-lg px-3 py-1.5 text-sm w-full outline-none focus:border-indigo-500/50" />
                    ) : (
                      <div className="text-sm text-zinc-300">{product.benefits?.join(' • ') || 'None'}</div>
                    )}
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">Variants (comma separated)</div>
                    {editingId === product.id ? (
                      <input type="text" value={editForm.variants?.join(', ') || ''} onChange={e => handleChange('variants', e.target.value)} className="bg-zinc-900 border border-white/10 rounded-lg px-3 py-1.5 text-sm w-full outline-none focus:border-indigo-500/50" />
                    ) : (
                      <div className="text-sm text-zinc-300">{product.variants?.join(' • ') || 'None'}</div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
