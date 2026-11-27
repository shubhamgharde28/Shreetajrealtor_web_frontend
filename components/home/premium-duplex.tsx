"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import PropertyCard from "@/components/property-card"
import { DatabaseService } from "@/lib/database-service"
import type { Property } from "@/lib/api-service"

export default function PremiumDuplex() {
  const [premiumDuplexes, setPremiumDuplexes] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPremiumDuplexes()
  }, [])

  const loadPremiumDuplexes = async () => {
    try {
      const { data, error } = await DatabaseService.getProperties({
        property_type: 'villa'
      })
      
      if (error) {
        console.error('Error loading premium duplexes:', error)
        setPremiumDuplexes([])
      } else {
        const premium = (data || []).filter((p: Property) => p.is_premium).slice(0, 4)
        setPremiumDuplexes(premium)
      }
    } catch (error) {
      console.error('Error loading premium duplexes:', error)
      setPremiumDuplexes([])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section className="py-20 md:py-28 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-accent mb-3 uppercase tracking-wider">
              Premium Duplex Residences
            </span>
            <h2 className="section-title">Spacious Two-Level Homes</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse bg-gray-200 rounded-lg h-80"></div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (premiumDuplexes.length === 0) return null

  return (
    <section className="py-20 md:py-28 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block text-sm font-semibold text-accent mb-3 uppercase tracking-wider">
            Premium Duplex Residences
          </span>
          <h2 className="section-title">Spacious Two-Level Homes</h2>
          <p className="section-subtitle">
            Elegant layouts with private terraces and luxurious finishes for your lifestyle
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mb-12">
          {premiumDuplexes.map((property, index) => (
            <div
              key={property.id}
              className="animate-in fade-in slide-in-from-bottom-4 duration-700"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <PropertyCard property={{
                ...property,
                id: parseInt(property.id),
                image: property.images?.[0] || "/placeholder.svg",
                badge: property.is_premium ? "Premium" : "For Sale",
              }} />
            </div>
          ))}
        </div>

        <div className="text-center pt-8">
          <Link
            href="/properties?type=township"
            className="btn-secondary px-10 py-4 text-lg inline-flex items-center gap-2 group"
          >
            Explore Duplex Homes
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
    </section>
  )
}
