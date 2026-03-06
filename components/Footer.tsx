'use client'

import { Github, Mail, MessageCircle, ArrowUp } from 'lucide-react'

interface FooterProps {
  translations: Record<string, any>
}

export default function Footer({ translations }: FooterProps) {
  const t = translations.footer
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/davlat-26',
      label: t.links.github,
    },
    {
      icon: Mail,
      href: 'mailto:davlatjonmannonov89@gmail.com',
      label: t.links.email,
    },
    {
      icon: MessageCircle,
      href: 'https://t.me/davlatbe_26',
      label: t.links.telegram,
    },
  ]

  return (
    <footer className="bg-card/20 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 py-12 space-y-8">
        {/* Footer Content */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Brand Section */}
          <div className="space-y-4 animate-fade-in-left" style={{ animationDelay: '100ms' }}>
            <h3 className="text-2xl font-bold">
              <span className="text-foreground">Code</span><span className="text-primary">Nest</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              {translations.footer?.description || 'Frontend developer creating modern, responsive web applications with React, JavaScript, and TypeScript.'}
            </p>
          </div>

          {/* Social Links */}
          <div className="space-y-4 animate-fade-in-right" style={{ animationDelay: '200ms' }}>
            <h4 className="font-semibold text-foreground">{translations.footer?.connect || 'Connect'}</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-3 bg-card hover:bg-primary hover:text-primary-foreground rounded-lg transition-all duration-200 hover:shadow-lg hover:scale-110"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>
            © {currentYear} CodeNest {t.copyright}
          </p>
          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors hover:translate-y-[-2px]"
          >
            <ArrowUp className="w-4 h-4" />
            {translations.footer?.backToTop || 'Back to top'}
          </button>
        </div>
      </div>
    </footer>
  )
}
