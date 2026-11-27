"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import PropertyCard from "@/components/property-card"
import { DatabaseService } from "@/lib/database-service"
import type { Property } from "@/lib/api-service"

export default function TownshipLiving() {
  const [townshipProperties, setTownshipProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadTownshipProperties()
  }, [])

  const loadTownshipProperties = async () => {
    try {
      const { data, error } = await DatabaseService.getProperties()
      
      if (error) {
        console.error('Error loading township properties:', error)
        setTownshipProperties([])
      } else {
        const township = (data || []).filter((p: Property) => ['land', 'commercial'].includes(p.type)).slice(0, 4)
        setTownshipProperties(township)
      }
    } catch (error) {
      console.error('Error loading township properties:', error)
      setTownshipProperties([])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section className="py-20 md:py-28 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-secondary mb-3 uppercase tracking-wider">
              Township Living
            </span>
            <h2 className="section-title">Planned Communities for Upscale Living</h2>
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

  if (townshipProperties.length === 0) return null

  return (
    <section className="py-20 md:py-28 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block text-sm font-semibold text-secondary mb-3 uppercase tracking-wider">
            Township Living
          </span>
          <h2 className="section-title">Planned Communities for Upscale Living</h2>
          <p className="section-subtitle">Gated communities with parks, amenities, and a secure, premium lifestyle</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mb-12">
          {townshipProperties.map((property, index) => (
            <div
              key={property.id}
              className="animate-in fade-in slide-in-from-bottom-4 duration-700"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <PropertyCard property={{
                ...property,
                id: parseInt(property.id),
                image: property.images?.[0] || "/placeholder.svg",
                badge: property.is_featured ? "Featured" : "For Sale",
              }} />
            </div>
          ))}
        </div>

        <div className="text-center pt-8">
          <Link
            href="/properties?type=layout"
            className="btn-secondary px-10 py-4 text-lg inline-flex items-center gap-2 group"
          >
            Discover Township Living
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
