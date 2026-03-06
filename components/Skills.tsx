'use client'

import { Code, Palette, Zap } from 'lucide-react'

interface SkillsProps {
  translations: Record<string, any>
}

export default function Skills({ translations }: SkillsProps) {
  const t = translations.skills

  const skillCategories = [
    {
      icon: Code,
      title: t.frontend,
      skills: ['HTML5', 'CSS3', 'SASS', 'JavaScript ES6+', 'React 18+'],
    },
    {
      icon: Palette,
      title: t.styling,
      skills: ['Tailwind CSS', 'Responsive Design', 'Shadcn/ui', 'UI Libraries'],
    },
    {
      icon: Zap,
      title: t.tools,
      skills: ['Git/GitHub', 'VS Code', 'npm/pnpm'],
    },
  ]

  return (
    <section id="skills" className="py-12 sm:py-20 px-4 bg-card/5">
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Title */}
        <div className="space-y-2 sm:space-y-4 text-center animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          {t.title} <span className="text-primary"></span>
          </h2>
          <p className="text-muted-foreground text-xs sm:text-sm md:text-lg max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            const isLast = index === skillCategories.length - 1 && skillCategories.length % 2 !== 0
            return (
              <div
                key={index}
                className={`animate-fade-in-up bg-card border border-border p-6 sm:p-8 rounded-xl hover:border-primary transition-all duration-300 hover:shadow-lg backdrop-blur-sm ${
                  isLast ? 'md:col-start-1' : ''
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div className="p-2 sm:p-3 bg-primary/20 rounded-lg">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-foreground">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 sm:px-4 py-1 sm:py-2 bg-background border border-border rounded-full text-xs sm:text-sm text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
        
      </div>
    </section>
  )
}
