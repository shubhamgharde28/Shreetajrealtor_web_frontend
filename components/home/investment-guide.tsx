"use client"

import { TrendingUp, PieChart, Target, DollarSign } from "lucide-react"

const guides = [
  {
    icon: TrendingUp,
    title: "Market Trends",
    description: "Stay updated with latest real estate market trends and price movements in your area.",
  },
  {
    icon: PieChart,
    title: "Portfolio Strategy",
    description: "Develop smart investment strategies to maximize returns and minimize risks.",
  },
  {
    icon: Target,
    title: "Goal Planning",
    description: "Align your property investments with your long-term financial goals.",
  },
  {
    icon: DollarSign,
    title: "Financial Planning",
    description: "Expert financial guidance for affordable property purchases and investments.",
  },
]

export default function InvestmentGuide() {
  return (
    <section className="py-20 md:py-28 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-primary to-accent opacity-5"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="section-title">Investment Guidance</h2>
          <p className="section-subtitle">Smart real estate investment tips and market insights</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {guides.map((guide, index) => {
            const Icon = guide.icon
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-white/80 to-white/60 dark:from-card/80 dark:to-card/60 backdrop-blur-sm rounded-xl p-8 border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-700"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">{guide.title}</h3>
                    <p className="text-sm text-foreground/70 leading-relaxed">{guide.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
