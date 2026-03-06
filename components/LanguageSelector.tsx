'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

interface LanguageSelectorProps {
  onSelect: (lang: 'en' | 'ru' | 'uz') => void
}

export default function LanguageSelector({ onSelect }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    const hasSelected = localStorage.getItem('languageSelected')
    if (!hasSelected) {
      setIsOpen(true)
    }
  }, [])

  const handleSelect = (lang: 'en' | 'ru' | 'uz') => {
    localStorage.setItem('languageSelected', 'true')
    localStorage.setItem('language', lang)
    setIsOpen(false)
    onSelect(lang)
  }

  if (!isClient || !isOpen) {
    return null
  }

  const languages = [
    { code: 'uz' as const, name: 'O\'zbekcha', flag: '🇺🇿' },
    { code: 'ru' as const, name: 'Русский', flag: '🇷🇺' },
    { code: 'en' as const, name: 'English', flag: '🇬🇧' },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .animate-slide-modal {
          animation: slideDown 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>

      <div className="animate-slide-modal bg-card border border-primary/30 rounded-3xl p-8 sm:p-12 max-w-sm mx-4 space-y-8 shadow-2xl shadow-primary/20">
        {/* Logo */}
        {/* <div className="flex justify-center animate-float">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24">
            <Image
              src="/images/logo.png"
              alt="CodeNest"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div> */}

        {/* Content */}
        <div className="space-y-3 text-center">
        <div className="text-3xl sm:text-4xl font-bold">
  <span className="text-foreground">Code</span>
  <span className="text-primary">Nest</span>
</div>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          Boshlash uchun o'zingiz yoqtirgan tilni tanlang
          </p>
        </div>

        {/* Language Buttons */}
        <div className="space-y-3">
          {languages.map((lang, index) => (
            <button
            key={lang.code}
            onClick={() => handleSelect(lang.code)}
            className="w-full py-2 px-4 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground rounded-lg font-medium transition-all duration-300 hover:shadow-md hover:scale-105 flex items-center justify-center gap-2 text-sm group"
          >
            <span className="text-lg group-hover:scale-110 transition-transform">{lang.flag}</span>
            <span>{lang.name}</span>
          </button>
          ))}
        </div>

        {/* Footer Text */}
        <p className="text-xs text-muted-foreground text-center">
        Tilni istalgan vaqtda menyudan o'zgartirishingiz mumkin
        </p>
      </div>
    </div>
  )
}
