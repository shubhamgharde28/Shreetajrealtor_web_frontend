"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import PropertyCard from "@/components/property-card"
import AIPropertyMatcher from "@/components/ai-property-matcher"
import Link from "next/link"
import { DatabaseService } from "@/lib/database-service"
import type { Property } from "@/lib/api-service"

// Hero images for carousel
const heroImages = [
  "/luxury-penthouse-skyline-view.jpg",
  "/luxury-modern-apartment-interior.jpg",
  "/beautiful-family-villa-exterior.jpg",
  "/professional-commercial-office-space.jpg",
  "/elegant-townhouse-design.jpg"
]

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    loadProperties()
  }, [])

  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const loadProperties = async () => {
    try {
      const { data, error } = await DatabaseService.getProperties()
      
      if (error) {
        console.error('Error loading properties:', error)
      } else {
        setProperties(data || [])
      }
    } catch (error) {
      console.error('Error loading properties:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading properties...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section with Background Image Slider */}
      <div className="pt-16 md:pt-20">
        <div className="relative min-h-[50vh] md:min-h-[60vh] flex items-center">
          <div className="absolute inset-0">
            {/* Background Image Carousel */}
            {heroImages.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
                  index === currentImageIndex ? 'opacity-70' : 'opacity-0'
                }`}
                style={{
                  backgroundImage: `url(${image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          </div>
          
          <div className="relative z-10 w-full px-4 py-16 md:py-24">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-3xl md:text-5xl font-bold mb-2 text-white drop-shadow-2xl" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.6)'}}>Browse Properties</h1>
              <p className="text-lg text-white drop-shadow-lg" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.8)'}}>
                Find your perfect property from our extensive collection
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="py-8 md:py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <AIPropertyMatcher properties={properties} />

            <p className="text-muted-foreground mb-6 font-medium">
              Showing{" "}
              <span className="text-primary font-bold">
                {properties.length}
              </span>{" "}
              properties
            </p>

            {properties.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((property) => (
                  <PropertyCard key={property.id} property={{
                    ...property,
                    id: property.id,
                    image:
                      property.images?.[0] ||
                      property.featured_image?.image ||
                      property.image_uploads?.[0]?.image ||
                      "/placeholder.svg",
                    badge: property.is_featured ? "Featured" : "For Sale",
                  }} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground mb-4">
                  No properties found.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}