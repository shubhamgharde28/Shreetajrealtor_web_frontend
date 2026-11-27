"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { DatabaseService } from "@/lib/database-service"
import type { Property } from "@/lib/api-service"
import { Share2, MapPin, Bed, Bath, Ruler, Home, ChevronLeft, ChevronRight, Check, Copy, MessageSquare, Facebook, X as XIcon } from "lucide-react"

export default function PropertyDetailPage() {
  const params = useParams()
  const propertyId = params?.id as string
  const [propertyData, setPropertyData] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showShareOptions, setShowShareOptions] = useState(false)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [lightboxImageIndex, setLightboxImageIndex] = useState(0)

  useEffect(() => {
    if (propertyId) loadProperty()
  }, [propertyId])

  const loadProperty = async () => {
    try {
      const { data, error } = await DatabaseService.getPropertyById(propertyId)
      
      if (error) {
        console.error('Error loading property:', error)
      } else {
        setPropertyData(data)
      }
    } catch (error) {
      console.error('Error loading property:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const imageCount = propertyData?.images?.length || propertyData?.image_uploads?.length || 0
    if (!propertyData || imageCount <= 1) return
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % imageCount)
    }, 3000)
    
    return () => clearInterval(interval)
  }, [propertyData])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isLightboxOpen) return
      if (e.key === "Escape") closeLightbox()
      if (e.key === "ArrowRight") nextImage()
      if (e.key === "ArrowLeft") previousImage()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isLightboxOpen, propertyData])

  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} L`
    }
    return `₹${price.toLocaleString('en-IN')}`
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-32 flex justify-center items-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading property...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (!propertyData) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-32 flex justify-center items-center">
          <div className="text-center">
            <p className="text-xl text-muted-foreground mb-4">Property not found</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  const openLightbox = (index: number) => {
    setLightboxImageIndex(index)
    setIsLightboxOpen(true)
  }

  const closeLightbox = () => {
    setIsLightboxOpen(false)
  }

  const propertyImages = propertyData.images && propertyData.images.length > 0
    ? propertyData.images
    : propertyData.image_uploads?.map((img) => img.image) || []

  const nextImage = () => {
    setLightboxImageIndex((prev) => (prev + 1) % propertyImages.length)
  }

  const previousImage = () => {
    setLightboxImageIndex((prev) => (prev - 1 + propertyImages.length) % propertyImages.length)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-16 md:pt-20">
        {/* Image Gallery Grid */}
        <div className="py-6 px-4">
          <div className="max-w-7xl mx-auto">
            {/* Single image - full width */}
            {propertyImages.length === 1 && (
              <div 
                className="relative h-96 md:h-[500px] cursor-pointer group overflow-hidden rounded-lg"
                onClick={() => openLightbox(0)}
              >
                <img
                  src={propertyImages[0] || "/placeholder.svg"}
                  alt={`${propertyData.title}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
              </div>
            )}

            {/* Two images - side by side */}
            {propertyImages.length === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
                {propertyImages.map((image, index) => (
                  <div 
                    key={index}
                    className="relative h-64 md:h-96 cursor-pointer group overflow-hidden rounded-lg"
                    onClick={() => openLightbox(index)}
                  >
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`${propertyData.title} - ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
                  </div>
                ))}
              </div>
            )}

            {/* Three or more images - grid layout */}
            {propertyImages.length >= 3 && (
              <div className="grid grid-cols-4 gap-2 md:gap-3">
                {/* Main large image */}
                <div 
                  className="col-span-4 md:col-span-2 md:row-span-2 relative h-64 md:h-full min-h-[400px] cursor-pointer group overflow-hidden rounded-lg"
                  onClick={() => openLightbox(0)}
                >
                  <img
                    src={propertyImages[0] || "/placeholder.svg"}
                    alt={`${propertyData.title} - Main`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
                </div>
                
                {/* Grid of smaller images */}
                {propertyImages.slice(1, 5).map((image, index) => (
                  <div 
                    key={index + 1}
                    className="relative h-32 md:h-48 cursor-pointer group overflow-hidden rounded-lg"
                    onClick={() => openLightbox(index + 1)}
                  >
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`${propertyData.title} - ${index + 2}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
                    
                    {/* Show "View All" button on last visible image if there are more */}
                    {index === 3 && propertyImages.length > 5 && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <div className="text-white text-center">
                          <div className="text-2xl font-bold">+{propertyImages.length - 5}</div>
                          <div className="text-sm">View All Photos</div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Lightbox Modal */}
        {isLightboxOpen && (
          <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-all z-50"
            >
              <XIcon size={32} />
            </button>

            {/* Image counter */}
            <div className="absolute top-4 left-4 text-white text-lg font-medium z-50 bg-black/50 px-4 py-2 rounded-full">
              {lightboxImageIndex + 1} / {propertyImages.length}
            </div>

            {/* Previous button */}
            <button
              onClick={previousImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-black/50 hover:bg-black/70 p-3 rounded-full transition-all z-50"
            >
              <ChevronLeft size={40} />
            </button>

            {/* Next button */}
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white bg-black/50 hover:bg-black/70 p-3 rounded-full transition-all z-50"
            >
              <ChevronRight size={40} />
            </button>

            {/* Main image */}
            <div className="max-w-7xl max-h-[90vh] px-4">
              <img
                src={propertyImages[lightboxImageIndex] || "/placeholder.svg"}
                alt={`${propertyData.title} - ${lightboxImageIndex + 1}`}
                className="max-w-full max-h-[90vh] object-contain"
              />
            </div>
          </div>
        )}

        {/* Property Details */}
        <div className="py-6 sm:py-8 md:py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {/* Main Content */}
              <div className="md:col-span-2">
                {/* Header */}
                <div className="mb-6 sm:mb-8">
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-4">
                    <div className="w-full">
                      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
                        {propertyData.title}
                      </h1>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin size={18} className="text-accent shrink-0" />
                        <span>{propertyData.location}</span>
                      </div>
                    </div>
                    <div className="text-right w-full sm:w-auto">
                      <p className="text-3xl sm:text-4xl md:text-5xl font-black text-primary">
                        {formatPrice(propertyData.price)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">Listing Price</p>
                    </div>
                  </div>
                  
                  {/* Key Features */}
                  <div className="flex flex-wrap gap-4 text-sm">
                    {(propertyData.bedrooms ?? 0) > 0 && (
                      <div className="flex items-center gap-2">
                        <Bed className="text-primary" size={20} />
                        <span className="font-medium">{propertyData.bedrooms} Beds</span>
                      </div>
                    )}
                    {(propertyData.bathrooms ?? 0) > 0 && (
                      <div className="flex items-center gap-2">
                        <Bath className="text-primary" size={20} />
                        <span className="font-medium">{propertyData.bathrooms} Baths</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Ruler className="text-primary" size={20} />
                      <span className="font-medium">{propertyData.area_sqft.toLocaleString()} sq ft</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Home className="text-primary" size={20} />
                      <span className="font-medium capitalize">{propertyData.type}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="bg-card border rounded-xl p-4 sm:p-6 mb-6 shadow-sm">
                  <h2 className="text-xl sm:text-2xl font-bold mb-3">About This Property</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {propertyData.description}
                  </p>
                </div>

                {/* Amenities */}
                {propertyData.amenities && propertyData.amenities.length > 0 && (
                  <div className="bg-card border rounded-xl p-4 sm:p-6 mb-6 shadow-sm">
                    <h2 className="text-xl sm:text-2xl font-bold mb-4">Amenities</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {propertyData.amenities.map((amenity, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <Check className="text-accent shrink-0" size={18} />
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Nearby Facilities */}
                {propertyData.nearby_facilities && propertyData.nearby_facilities.length > 0 && (
                  <div className="bg-card border rounded-xl p-4 sm:p-6 mb-6 shadow-sm">
                    <h2 className="text-xl sm:text-2xl font-bold mb-4">Nearby Facilities</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {propertyData.nearby_facilities.map((facility, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <MapPin className="text-primary shrink-0" size={16} />
                          <span>{facility}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar - Contact Agent */}
              <div>
                <div className="bg-linear-to-br from-primary/10 to-secondary/10 border-2 border-primary/20 rounded-xl p-4 sm:p-6 sticky top-24 space-y-4 shadow-lg">
                  <h3 className="text-lg sm:text-xl font-bold">Contact Agent</h3>
                  
                  <div className="space-y-2">
                    <a
                      href="tel:+919876543210"
                      className="btn-primary block text-center py-2.5 rounded-lg"
                    >
                      Call Agent
                    </a>
                    <a
                      href="mailto:info@shreetajrealtor.com"
                      className="btn-secondary block text-center py-2.5 rounded-lg"
                    >
                      Send Email
                    </a>
                  </div>
                  
                  <div className="p-3 bg-white/50 dark:bg-black/20 rounded-lg space-y-2 text-xs">
                    <p>
                      <span className="font-semibold">Phone:</span><br />
                      <a href="tel:+919876543210" className="text-primary">
                        +91 98765 43210
                      </a>
                    </p>
                    <p>
                      <span className="font-semibold">Email:</span><br />
                      <a href="mailto:info@shreetajrealtor.com" className="text-primary break-all">
                        info@shreetajrealtor.com
                      </a>
                    </p>
                  </div>
                  
                  <button className="w-full border-2 border-primary text-primary font-semibold py-2.5 rounded-lg hover:bg-primary hover:text-white transition-all">
                    Schedule Tour
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
