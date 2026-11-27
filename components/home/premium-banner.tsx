"use client"

import Link from "next/link"

interface PremiumBannerProps {
  title: string
  subtitle: string
  description: string
  buttonText: string
  buttonLink: string
  imageSrc: string
  imageAlt: string
  reverse?: boolean
  backgroundColor?: string
}

export default function PremiumBanner({
  title,
  subtitle,
  description,
  buttonText,
  buttonLink,
  imageSrc,
  imageAlt,
  reverse = false,
  backgroundColor = "from-primary/10 to-accent/10",
}: PremiumBannerProps) {
  return (
    <section className={`py-20 md:py-28 px-4 bg-gradient-to-br ${backgroundColor} relative overflow-hidden`}>
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -mr-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full -ml-48 blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${reverse ? "lg:grid-flow-dense" : ""}`}>
          {/* Image */}
          <div
            className={`relative h-96 md:h-[450px] rounded-2xl overflow-hidden shadow-2xl ${reverse ? "lg:col-start-2" : ""}`}
          >
            <img
              src={imageSrc || "/placeholder.svg"}
              alt={imageAlt}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>

          {/* Content */}
          <div className={reverse ? "lg:col-start-1" : ""}>
            <span className="inline-block text-sm font-semibold text-primary mb-3 uppercase tracking-wider">
              {subtitle}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground mb-6 text-balance leading-tight">
              {title}
            </h2>
            <p className="text-lg text-foreground/75 mb-8 leading-relaxed">{description}</p>

            <Link
              href={buttonLink}
              className="btn-primary px-8 py-4 text-base md:text-lg inline-flex items-center gap-2 group"
            >
              {buttonText}
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
