"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import PropertyCard from "@/components/property-card"
import { DatabaseService } from "@/lib/database-service"
import type { Property } from "@/lib/api-service"

export default function FeaturedProperties() {
  const [featuredProperties, setFeaturedProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadFeaturedProperties()
  }, [])

  const loadFeaturedProperties = async () => {
    try {
      const { data, error } = await DatabaseService.getProperties()

      if (error) {
        console.error('Error loading featured properties:', error)
        setFeaturedProperties([])
      } else {
        const featured = (data || []).filter(property => property.is_featured)
        setFeaturedProperties(featured.slice(0, 4))
      }
    } catch (error) {
      console.error('Error loading featured properties:', error)
      setFeaturedProperties([])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section id="properties" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
              ⭐ FEATURED LISTINGS
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Premium Properties
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse bg-gray-200 rounded-lg h-80"></div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (featuredProperties.length === 0) {
    return (
      <section id="properties" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            ⭐ FEATURED LISTINGS
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Premium Properties
          </h2>
          <p className="text-gray-600 mb-8">No featured properties available at the moment.</p>
          <Link 
            href="/properties" 
            className="inline-flex items-center gap-3 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300"
          >
            View All Properties
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section id="properties" className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            ⭐ FEATURED LISTINGS
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Premium Properties
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our handpicked selection of exceptional properties, each offering unique value and premium locations
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {featuredProperties.map((property, index) => (
            <div
              key={property.id}
              className="group"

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

        <div className="text-center">
          <Link 
            href="/properties" 
            className="inline-flex items-center gap-3 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl group"
          >
            View All Properties
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>


    </section>
  )
}