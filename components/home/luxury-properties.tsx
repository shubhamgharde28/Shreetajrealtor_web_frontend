"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import PropertyCard from "@/components/property-card"
import { DatabaseService } from "@/lib/database-service"
import type { Property } from "@/lib/api-service"

export default function LuxuryProperties() {
  const [luxuryProperties, setLuxuryProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadLuxuryProperties()
  }, [])

  const loadLuxuryProperties = async () => {
    try {
      const { data, error } = await DatabaseService.getProperties()
      
      if (error) {
        console.error('Error loading luxury properties:', error)
        setLuxuryProperties([])
      } else {
        const premium = (data || []).filter((p: Property) => p.is_premium).slice(0, 4)
        setLuxuryProperties(premium)
      }
    } catch (error) {
      console.error('Error loading luxury properties:', error)
      setLuxuryProperties([])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section className="py-20 md:py-28 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-primary mb-3 uppercase tracking-wider">
              Luxury Collection
            </span>
            <h2 className="section-title">Premium & Exclusive Properties</h2>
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

  if (luxuryProperties.length === 0) return null

  return (
    <section className="py-20 md:py-28 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block text-sm font-semibold text-primary mb-3 uppercase tracking-wider">
            Luxury Collection
          </span>
          <h2 className="section-title">Premium & Exclusive Properties</h2>
          <p className="section-subtitle">Handpicked luxury properties for discerning investors and homeowners</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mb-12">
          {luxuryProperties.map((property, index) => (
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
          <Link href="/properties" className="btn-secondary px-10 py-4 text-lg inline-flex items-center gap-2 group">
            Browse Luxury Collection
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
