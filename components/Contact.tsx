'use client'

import { useState } from 'react'
import { Mail, Phone, MessageCircle, Github, Copy, Check } from 'lucide-react'

interface ContactProps {
  translations: Record<string, any>
}

export default function Contact({ translations }: ContactProps) {
  const t = translations.contact
  const [copied, setCopied] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const contactInfo = [
    {
      icon: Mail,
      label: t.email,
      value: t.emailAddr,
      href: `mailto:${t.emailAddr}`,
      type: 'email',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: t.phone,
      href: `tel:${t.phone.replace(/\s/g, '')}`,
      type: 'phone',
    },
    {
      icon: MessageCircle,
      label: 'Telegram',
      value: t.telegram,
      href: 'https://t.me/davlatbe_26',
      type: 'telegram',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/davlat-26',
      href: 'https://github.com/davlat-26',
      type: 'github',
    },
  ]

  const handleCopy = (value: string, type: string) => {
    navigator.clipboard.writeText(value)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const messages = JSON.parse(localStorage.getItem('portfolioMessages') || '[]')
      const newMessage = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        message: formData.message,
        timestamp: new Date().toISOString(),
        read: false,
      }
      messages.push(newMessage)
      localStorage.setItem('portfolioMessages', JSON.stringify(messages))
      
      setSubmitted(true)
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' })
        setSubmitted(false)
      }, 3000)
    } catch (error) {
      console.error('Error saving message:', error)
    }
  }

  return (
    <section id="contact" className="py-12 sm:py-20 px-4">
      <div className="max-w-4xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Title */}
        <div className="space-y-2 sm:space-y-4 text-center animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            {t.title} <span className="text-primary"></span>
          </h2>
          <p className="text-muted-foreground text-xs sm:text-sm md:text-lg max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Contact Info */}
          <div className="space-y-4 sm:space-y-6 animate-fade-in-left" style={{ animationDelay: '100ms' }}>
            <h3 className="text-xl sm:text-2xl font-bold">Quick Links</h3>
            {contactInfo.map((contact, index) => {
              const Icon = contact.icon
              return (
                <div key={index} className="group flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg hover:bg-card/50 transition-colors">
                  <div className="p-2 sm:p-3 bg-primary/20 rounded-lg mt-1 group-hover:bg-primary/30 transition-colors flex-shrink-0">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  <div className="flex-1 space-y-1 sm:space-y-2 min-w-0">
                    <h4 className="font-semibold text-sm sm:text-base text-foreground">{contact.label}</h4>
                    <div className="flex items-center gap-2 flex-wrap">
                      <a
                        href={contact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary/80 transition-colors break-all text-xs sm:text-sm"
                      >
                        {contact.value}
                      </a>
                      {(contact.type === 'email' || contact.type === 'phone') && (
                        <button
                          onClick={() => handleCopy(contact.value, contact.type)}
                          className="p-1 hover:bg-card rounded transition-colors flex-shrink-0"
                          aria-label="Copy"
                        >
                          {copied === contact.type ? (
                            <Check className="w-4 h-4 text-accent" />
                          ) : (
                            <Copy className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Contact Form */}
          <div className="space-y-4 sm:space-y-6 animate-fade-in-right" style={{ animationDelay: '200ms' }}>
            <h3 className="text-xl sm:text-2xl font-bold">{t.send}</h3>
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 bg-card/50 p-4 sm:p-6 rounded-xl backdrop-blur-sm border border-border/50">
              <div className="space-y-1 sm:space-y-2">
                <label className="block text-xs sm:text-sm font-medium text-foreground">
                  {t.name}
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={t.name}
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  {t.email}
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={t.email}
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  {t.message}
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={t.message}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="w-full px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-all duration-200 hover:translate-y-[-2px] hover:shadow-lg disabled:opacity-50"
              >
                {submitted ? '✓ Sent!' : t.send}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
