import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface AISettings {
  endpoint: string;
  model: string;
  temperature: number;
  topP: number;
  topK: number;
  contextWindow: number;
  maxTokens: number;
  retryCount: number;
  timeout: number;
}

const defaultSettings: AISettings = {
  endpoint: '',
  model: 'gemini-3.5-flash',
  temperature: 0.7,
  topP: 0.9,
  topK: 40,
  contextWindow: 8192,
  maxTokens: 4096,
  retryCount: 5,
  timeout: 300000,
};

interface SettingsContextType {
  settings: AISettings;
  updateSettings: (newSettings: Partial<AISettings>) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AISettings>(() => {
    const saved = localStorage.getItem('ai-creative-os-settings');
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('ai-creative-os-settings', JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (newSettings: Partial<AISettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
