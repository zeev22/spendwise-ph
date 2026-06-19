import { useState, useCallback, useEffect } from 'react'
import { DEFAULT_PRESETS, type QuickPreset } from '../lib/quickPresets'

const STORAGE_KEY = 'spendwise-quick-presets'

export function useQuickPresets() {
  const [presets, setPresets] = useState<QuickPreset[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) return JSON.parse(stored)
    } catch { /* ignore */ }
    return DEFAULT_PRESETS
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(presets))
  }, [presets])

  const updatePreset = useCallback((id: string, updates: Partial<QuickPreset>) => {
    setPresets(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p))
  }, [])

  const resetPresets = useCallback(() => {
    setPresets(DEFAULT_PRESETS)
  }, [])

  return { presets, updatePreset, resetPresets }
}
