"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"

// Trust indicators data
const trustIndicators = [
  { text: "10+ Years of Experience" },
  { text: "500+ Happy Clients" },
  { text: "100% Verified Properties" },
  { text: "Trusted Real Estate Experts" }
]

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Entrance animations
    const content = contentRef.current
    const image = imageRef.current

    if (content) {
      content.style.opacity = "0"
      content.style.transform = "translateY(30px)"
      setTimeout(() => {
        content.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out"
        content.style.opacity = "1"
        content.style.transform = "translateY(0)"
      }, 100)
    }

    if (image) {
      image.style.opacity = "0"
      image.style.transform = "translateX(40px)"
      setTimeout(() => {
        image.style.transition = "opacity 1s ease-out, transform 1s ease-out"
        image.style.opacity = "1"
        image.style.transform = "translateX(0)"
      }, 300)
    }
  }, [])

  return (
    <section ref={heroRef} className="relative h-[calc(100vh-80px)] bg-gradient-to-br from-white via-gray-50/50 to-primary/10 overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-10 left-10 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-20 w-64 h-64 bg-primary/3 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-gray-200/30 rounded-full blur-3xl" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.015]" 
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} 
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-8 lg:pt-32 lg:pb-12 h-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center h-full">
          
          {/* Left Column - Text Content */}
          <div ref={contentRef} className="space-y-4 text-center lg:text-left">
            {/* Main Headline */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.2] tracking-tight text-gray-900">
              Find Homes That
              <br />
              <span className="relative">
                <span className="text-primary">Define Your</span>
              </span>
              <br />
              <span className="text-primary">Lifestyle</span>
            </h1>

            {/* Subheading */}
            <p className="text-sm sm:text-base text-gray-600 max-w-md mx-auto lg:mx-0 leading-relaxed">
              Discover 100% verified properties with expert guidance. 
              Experience a hassle-free buying journey backed by years of trusted expertise.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link
                href="/properties"
                className="group inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-full font-semibold text-base transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02]"
              >
                Explore Properties
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 border-2 border-gray-200 hover:border-primary/30 text-gray-800 px-6 py-3 rounded-full font-semibold text-base transition-all duration-300 hover:scale-[1.02]"
              >
                Book Free Consultation
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="pt-4 border-t border-gray-200/60">
              <div className="grid grid-cols-2 gap-2 max-w-md mx-auto lg:mx-0">
                {trustIndicators.map((indicator, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-2 text-gray-700"
                    style={{ 
                      animationDelay: `${index * 100 + 600}ms`,
                    }}
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-xs font-medium">{indicator.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Premium Visual */}
          <div ref={imageRef} className="relative hidden lg:block">
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-gray-900/10">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 via-transparent to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-transparent z-10" />
                
                {/* Hero Image */}
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="Luxury modern home with premium architecture"
                  className="w-full h-[380px] object-cover"
                />
              </div>

              {/* Floating Accent Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary/10 rounded-xl -z-10" />
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gray-200/50 rounded-xl -z-10" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2.5 shadow-lg border border-gray-100 z-20">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">1000+</p>
                    <p className="text-xs text-gray-600 font-medium">Properties Delivered</p>
                  </div>
                </div>
              </div>

              {/* Top Right Badge */}
              <div className="absolute top-4 right-4 bg-primary text-white rounded-xl px-4 py-2 shadow-lg z-20">
                <p className="text-xs font-semibold">Premium Partner</p>
              </div>
            </div>
          </div>

          {/* Mobile Image - Visible only on mobile/tablet */}
          <div className="lg:hidden relative mt-8">
            <div className="relative rounded-2xl overflow-hidden shadow-xl mx-auto max-w-md">
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 via-transparent to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Luxury modern home"
                className="w-full h-64 sm:h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}