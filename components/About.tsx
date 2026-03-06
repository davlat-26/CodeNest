'use client'

interface AboutProps {
  translations: Record<string, any>
}

export default function About({ translations }: AboutProps) {
  const t = translations.about

  return (
    <section id="about" className="py-12 sm:py-20 px-4 bg-card/10">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-8 sm:space-y-12">
          {/* Section Title */}
          <div className="space-y-2 sm:space-y-4 text-center animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            {t.title} <span className="text-primary"></span>
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base md:text-lg">{t.subtitle}</p>
          </div>

          {/* About Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Left Column */}
            <div className="space-y-6 animate-fade-in-left" style={{ animationDelay: '100ms' }}>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-foreground">
                  {t.name} <span className="text-primary">Davlat</span>
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {t.intro}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-foreground">{t.goals}</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1 font-bold">→</span>
                    <span className="text-muted-foreground">{t.goal1}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1 font-bold">→</span>
                    <span className="text-muted-foreground">{t.goal2}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1 font-bold">→</span>
                    <span className="text-muted-foreground">{t.goal3}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1 font-bold">→</span>
                    <span className="text-muted-foreground">{t.goal4}</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-foreground">{t.stats}</h4>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-card/50 border border-border p-3 rounded-lg text-center hover:border-primary transition-colors">
                    <div className="text-2xl font-bold text-primary">1+</div>
                    <div className="text-xs text-muted-foreground">{t.experience}</div>
                  </div>
                  <div className="bg-card/50 border border-border p-3 rounded-lg text-center hover:border-primary transition-colors">
                    <div className="text-2xl font-bold text-primary">6+</div>
                    <div className="text-xs text-muted-foreground">{t.projects}</div>
                  </div>
                  <div className="bg-card/50 border border-border p-3 rounded-lg text-center hover:border-primary transition-colors">
                    <div className="text-2xl font-bold text-primary">99%</div>
                    <div className="text-xs text-muted-foreground">{t.clients}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6 animate-fade-in-right" style={{ animationDelay: '200ms' }}>
              <div className="bg-card border border-border/50 p-6 rounded-xl backdrop-blur-sm space-y-4 hover:border-primary/50 transition-colors">
                <h4 className="text-lg font-semibold text-foreground">Technologies</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium text-foreground">Languages:</p>
                    <p className="text-muted-foreground">HTML5, CSS3, SASS, JavaScript</p>
                  </div>
                  
                  <div>
                    <p className="font-medium text-foreground">Styling:</p>
                    <p className="text-muted-foreground">Tailwind CSS, Shadcn/ui</p>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Tools:</p>
                    <p className="text-muted-foreground">Git, GitHub, VS Code</p>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border/50 p-6 rounded-xl backdrop-blur-sm space-y-4 hover:border-primary/50 transition-colors">
                <h4 className="text-lg font-semibold text-foreground">Who I Help</h4>
                <ul className="space-y-2 text-sm">
                  <li className="text-muted-foreground flex items-start gap-2">
                    <span className="text-primary">✓</span> Startups & small businesses
                  </li>
                  <li className="text-muted-foreground flex items-start gap-2">
                    <span className="text-primary">✓</span> Website modernization
                  </li>
                  <li className="text-muted-foreground flex items-start gap-2">
                    <span className="text-primary">✓</span> Interactive UI components
                  </li>
                  <li className="text-muted-foreground flex items-start gap-2">
                    <span className="text-primary">✓</span> E-commerce & dynamic apps
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
