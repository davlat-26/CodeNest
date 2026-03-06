'use client'

import { useEffect, useState } from 'react'
import { Globe } from 'lucide-react'
import { Language, setLanguageInLocalStorage, getLanguageFromLocalStorage } from '@/lib/i18n'

interface LanguageModalProps {
  onLanguageSelect: (lang: Language) => void
  isOpen: boolean
}

export default function LanguageModal({ onLanguageSelect, isOpen }: LanguageModalProps) {
  const [visible, setVisible] = useState(isOpen)

  useEffect(() => {
    setVisible(isOpen)
  }, [isOpen])

  if (!visible) return null

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'uz', name: 'O\'zbekcha', flag: '🇺🇿' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
  ]

  const handleLanguageSelect = (lang: Language) => {
    setLanguageInLocalStorage(lang)
    onLanguageSelect(lang)
    setVisible(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="animate-fade-in-up bg-card border border-border rounded-2xl p-8 shadow-2xl max-w-md w-full mx-4">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Globe className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Select Language</h2>
        </div>

        <p className="text-muted-foreground mb-8">Tili tanlang / Выберите язык</p>

        {/* Language Options */}
        <div className="space-y-3">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageSelect(lang.code)}
              className="w-full px-6 py-4 rounded-lg border-2 border-border hover:border-primary hover:bg-primary/5 transition-all duration-200 text-left group"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{lang.flag}</span>
                <span className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {lang.name}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <p className="text-xs text-muted-foreground text-center mt-8">
          You can change language anytime from the header
        </p>
      </div>
    </div>
  )
}
