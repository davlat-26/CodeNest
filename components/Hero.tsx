'use client'

import Image from 'next/image'
import { Github, Mail, MessageCircle, ArrowRight } from 'lucide-react'

interface HeroProps {
  translations: Record<string, any>
}

export default function Hero({ translations }: HeroProps) {
  const t = translations.hero

  return (
    <section className="min-h-[73vh] flex items-center bg-background px-4 py-10">
      <style>{`
        @keyframes shimmer {
          0%, 100% {
            color: #1db854;
            text-shadow: 0 0 10px #22c55e, 0 0 20px #22c55e;
          }
          50% {
            color: #22c55e;
            text-shadow: 0 0 20px #22c55e, 0 0 40px #22c55e;
          }
        }
        .animate-shimmer {
          animation: shimmer 2.5s ease-in-out infinite;
        }
      `}</style>

      <div className="w-full max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Column */}
          <div className="space-y-3 animate-fade-in-left">
            <div className="space-y-2">
            <p className="text-lg sm:text-xl text-muted-foreground uppercase tracking-wide">Salom</p>
              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight">
                Men <span className="text-primary">Davlat</span>
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground">
                {t.title}
              </p>
            </div>

            <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed max-w-md">
              {t.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-4">
              
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-200 hover:translate-y-[-2px] hover:shadow-lg"
              >
                {t.contact}
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-2 sm:gap-3 pt-4 sm:pt-6">
              <a
                href="https://github.com/davlat-26"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 sm:p-3 bg-card hover:bg-primary hover:text-primary-foreground rounded-lg transition-all duration-200 hover:scale-110"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="https://t.me/davlatbe_26"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 sm:p-3 bg-card hover:bg-primary hover:text-primary-foreground rounded-lg transition-all duration-200 hover:scale-110"
                aria-label="Telegram"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="mailto:davlatjonmannonov89@gmail.com"
                className="p-2 sm:p-3 bg-card hover:bg-primary hover:text-primary-foreground rounded-lg transition-all duration-200 hover:scale-110"
                aria-label="Email"
              >
                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

          {/* Right Column - Profile Image */}
          {/* <div className="flex md:hidden items-center justify-center animate-fade-in-right mt-8" style={{ animationDelay: '200ms' }}>
            <div className="relative w-56 h-72 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/profile-new.jpg"
                alt="Davlat"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent"></div>
            </div>
          </div> */}

          {/* <div className="hidden md:flex items-center justify-center animate-fade-in-right" style={{ animationDelay: '200ms' }}>
            <div className="relative w-72 h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/profile-new.jpg"
                alt="Davlat"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent"></div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  )
}
