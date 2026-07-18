import React from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { X, Settings2, Database, Cpu, Activity, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: Props) {
  const { settings, updateSettings } = useSettings();

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    updateSettings({
      [name]: type === 'number' ? parseFloat(value) : value,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full max-w-2xl bg-[#050505] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-center">
                  <Settings2 className="w-5 h-5 text-zinc-300" />
                </div>
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-white">إعدادات الذكاء الاصطناعي</h2>
                  <p className="text-xs text-zinc-500">إعدادات محرك المعالجة والذكاء الاصطناعي</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto no-scrollbar flex-1 space-y-8">
              {/* Generation Parameters */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                  <Cpu className="w-4 h-4" /> معايير التوليد
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center justify-between text-xs font-medium text-zinc-500 mb-1">
                      <span>Temperature</span>
                      <span className="text-indigo-400 font-mono">{settings.temperature}</span>
                    </label>
                    <input
                      type="range"
                      name="temperature"
                      min="0"
                      max="2"
                      step="0.1"
                      value={settings.temperature}
                      onChange={handleChange}
                      className="w-full accent-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="flex items-center justify-between text-xs font-medium text-zinc-500 mb-1">
                      <span>Top P</span>
                      <span className="text-indigo-400 font-mono">{settings.topP}</span>
                    </label>
                    <input
                      type="range"
                      name="topP"
                      min="0"
                      max="1"
                      step="0.05"
                      value={settings.topP}
                      onChange={handleChange}
                      className="w-full accent-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="flex items-center justify-between text-xs font-medium text-zinc-500 mb-1">
                      <span>Top K</span>
                      <span className="text-indigo-400 font-mono">{settings.topK}</span>
                    </label>
                    <input
                      type="number"
                      name="topK"
                      value={settings.topK}
                      onChange={handleChange}
                      className="w-full bg-[#0a0a0a] border border-white/10 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 transition-all font-mono"
                    />
                  </div>
                  <div>
                    <label className="flex items-center justify-between text-xs font-medium text-zinc-500 mb-1">
                      <span>Max Tokens</span>
                      <span className="text-indigo-400 font-mono">{settings.maxTokens}</span>
                    </label>
                    <input
                      type="number"
                      name="maxTokens"
                      value={settings.maxTokens}
                      onChange={handleChange}
                      className="w-full bg-[#0a0a0a] border border-white/10 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 transition-all font-mono"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="flex items-center justify-between text-xs font-medium text-zinc-500 mb-1">
                      <span>Context Window (num_ctx)</span>
                      <span className="text-indigo-400 font-mono">{settings.contextWindow}</span>
                    </label>
                    <input
                      type="number"
                      name="contextWindow"
                      value={settings.contextWindow}
                      onChange={handleChange}
                      className="w-full bg-[#0a0a0a] border border-white/10 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 transition-all font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Performance & Network */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                  <Zap className="w-4 h-4" /> الأداء والشبكة
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center justify-between text-xs font-medium text-zinc-500 mb-1">
                      <span>Timeout (ms)</span>
                      <span className="text-indigo-400 font-mono">{settings.timeout}</span>
                    </label>
                    <input
                      type="number"
                      name="timeout"
                      step="1000"
                      value={settings.timeout}
                      onChange={handleChange}
                      className="w-full bg-[#0a0a0a] border border-white/10 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 transition-all font-mono"
                    />
                  </div>
                  <div>
                    <label className="flex items-center justify-between text-xs font-medium text-zinc-500 mb-1">
                      <span>Retry Count</span>
                      <span className="text-indigo-400 font-mono">{settings.retryCount}</span>
                    </label>
                    <input
                      type="number"
                      name="retryCount"
                      min="0"
                      max="5"
                      value={settings.retryCount}
                      onChange={handleChange}
                      className="w-full bg-[#0a0a0a] border border-white/10 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 transition-all font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-white/5 bg-[#030303] flex justify-end gap-3">
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold rounded-xl transition-all shadow-[0_0_15px_rgba(79,70,229,0.3)]"
              >
                حفظ الإعدادات وإغلاق
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
