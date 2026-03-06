'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, Lock, Globe } from 'lucide-react'

interface HeaderProps {
  currentLanguage: 'en' | 'ru' | 'uz'
  onLanguageChange?: (lang: 'en' | 'ru' | 'uz') => void
}

export default function Header({ currentLanguage = 'uz', onLanguageChange }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isLangOpen, setIsLangOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  const navLabels: Record<string, Record<string, string>> = {
    en: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
    },
    ru: {
      about: 'Обо мне',
      skills: 'Навыки',
      projects: 'Проекты',
      contact: 'Контакт',
    },
    uz: {
      about: 'Men haqimda',
      skills: 'Ko\'nikmalar',
      projects: 'Loyihalar',
      contact: 'Aloqa',
    },
  }

  const labels = navLabels[currentLanguage]

  const navLinks = [
    { href: '#about', label: labels.about },
    { href: '#skills', label: labels.skills },
    { href: '#projects', label: labels.projects },
    { href: '#contact', label: labels.contact },
  ]

  const languages = [
    { code: 'uz' as const, name: 'O\'zbekcha', flag: '🇺🇿' },
    { code: 'ru' as const, name: 'Русский', flag: '🇷🇺' },
    { code: 'en' as const, name: 'English', flag: '🇬🇧' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* Logo with Profile Image */}
          <Link href="#" className="flex items-center gap-2 sm:gap-3">
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden ring-2 ring-primary flex-shrink-0">
              <Image
                src="/images/profile-new.jpg"
                alt="CodeNest"
                fill
                className="justify content-center object-cover object-top"
                priority
              />
            </div>
            <div className="text-base sm:text-xl font-bold">
              <span className="text-foreground">Code</span>
              <span className="text-primary">Nest</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-foreground hover:text-primary transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="p-2 rounded-lg hover:bg-card transition-colors text-muted-foreground hover:text-foreground hidden sm:block"
                aria-label="Change language"
              >
                <Globe className="w-5 h-5" />
              </button>

              {isLangOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-2 z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        onLanguageChange?.(lang.code)
                        setIsLangOpen(false)
                      }}
                      className={`w-full px-4 py-2 text-left hover:bg-primary/10 transition-colors flex items-center gap-2 ${
                        currentLanguage === lang.code ? 'bg-primary/10 text-primary' : 'text-foreground'
                      }`}
                    >
                      <span>{lang.flag}</span>
                      {lang.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Admin Link */}
            <Link
              href="/admin"
              className="p-2 rounded-lg hover:bg-card transition-colors text-muted-foreground hover:text-foreground hidden sm:block"
              aria-label="Admin panel"
            >
              <Lock className="w-5 h-5" />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-lg hover:bg-card transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 space-y-3 pb-4 animate-slide-up">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-2 text-foreground hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/admin"
              className="flex items-center gap-2 py-2 text-muted-foreground hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <Lock className="w-4 h-4" />
              Admin
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
