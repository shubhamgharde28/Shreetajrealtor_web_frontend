"use client"

import { Home, Building2, TrendingUp, Users, MapPin, Award } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Property Consultation",
    description: "Expert guidance for finding your perfect property investment with personalized recommendations.",
    color: "text-primary",
  },
  {
    icon: Building2,
    title: "Portfolio Management",
    description: "Comprehensive real estate portfolio management and optimization services.",
    color: "text-accent",
  },
  {
    icon: TrendingUp,
    title: "Investment Analysis",
    description: "Detailed market analysis and ROI projections for smart investment decisions.",
    color: "text-secondary",
  },
  {
    icon: Users,
    title: "Legal Support",
    description: "Complete legal assistance and documentation support throughout transactions.",
    color: "text-muted",
  },
  {
    icon: MapPin,
    title: "Location Insights",
    description: "In-depth neighborhood analysis and location-specific market intelligence.",
    color: "text-primary",
  },
  {
    icon: Award,
    title: "Certified Agents",
    description: "Award-winning agents with years of expertise and proven track record.",
    color: "text-accent",
  },
]

export default function ServicesShowcase() {
  return (
    <section className="py-24 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            🏆 PROFESSIONAL SERVICES
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Complete Real Estate Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From consultation to closing, we provide comprehensive services to ensure your real estate journey is smooth and successful
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 hover:border-primary/20 transition-all duration-500 hover:-translate-y-2"

              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-300 mb-6">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>


    </section>
  )
}
