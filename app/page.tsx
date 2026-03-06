'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import LanguageSelector from '@/components/LanguageSelector'
import en from '@/locales/en.json'
import ru from '@/locales/ru.json'
import uz from '@/locales/uz.json'

type Language = 'en' | 'ru' | 'uz'

const translations: Record<Language, typeof uz> = { en, ru, uz }

export default function Home() {
  const [language, setLanguage] = useState<Language>('uz')
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    document.documentElement.style.scrollBehavior = 'smooth'
    
    const savedLang = localStorage.getItem('language') as Language
    if (savedLang && translations[savedLang]) {
      setLanguage(savedLang)
    }
  }, [])

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem('language', lang)
  }

  if (!isClient) {
    return null
  }

  const t = translations[language]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <LanguageSelector onSelect={handleLanguageChange} />
      <Header currentLanguage={language} onLanguageChange={handleLanguageChange} />
      <main>
        <Hero translations={t} />
        <About translations={t} />
        <Skills translations={t} />
        <Projects translations={t} />
        <Contact translations={t} />
      </main>
      <Footer translations={t} />
    </div>
  )
}
