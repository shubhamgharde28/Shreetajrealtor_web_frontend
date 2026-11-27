"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Link from "next/link"
import { MapPin, Filter, Calendar, TrendingUp, Home } from "lucide-react"
import { DatabaseService } from "@/lib/database-service"
import type { Township } from "@/lib/api-service"

// Mock data for townships (will be replaced with real data)
const mockTownships: Township[] = [
  {
    id: "1",
    name: "Green Valley Township",
    slug: "green-valley-township",
    description: "Premium residential township with modern amenities and green spaces",
    detailed_description: "Experience luxury living in our thoughtfully planned community featuring world-class amenities, lush green spaces, and modern infrastructure.",
    tagline: "Where Nature Meets Luxury",
    location: "Green Valley, Hyderabad",
    address: "Survey No. 123, Green Valley Road, Hyderabad - 500001",
    total_area_acres: 50,
    total_plots: 150,
    available_plots: 95,
    sold_plots: 55,
    price_range_min: 2500000,
    price_range_max: 8500000,
    price_per_sqft_min: 4500,
    price_per_sqft_max: 7500,
    images: [
      "/planned-community-township-parks-amenities-gated-s.jpg",
      "/luxury-penthouse-skyline-view.jpg",
      "/beautiful-family-villa-exterior.jpg"
    ],
    master_plan_image: "/planned-community-township-parks-amenities-gated-s.jpg",
    brochure_url: "/brochures/green-valley-brochure.pdf",
    amenities: [
      "Swimming Pool",
      "Gymnasium", 
      "Children's Play Area",
      "Clubhouse",
      "24/7 Security",
      "Power Backup",
      "Landscaped Gardens",
      "Jogging Track"
    ],
    nearby_facilities: [
      "Metro Station - 2km",
      "International Airport - 15km", 
      "IT Hub - 8km",
      "Shopping Mall - 3km",
      "Hospitals - 1.5km",
      "Schools - 1km"
    ],
    unique_features: [
      "Eco-friendly Design",
      "Rainwater Harvesting",
      "Solar Power Integration",
      "Wide Roads",
      "Underground Utilities"
    ],
    developer_name: "Shree Taj Developers",
    project_status: "construction",
    possession_date: "2025-12-31",
    approval_numbers: ["DTCP/2024/001", "RERA/AP/001/2024"],
    is_featured: true,
    is_premium: true,
    launch_date: "2024-01-15",
    seo_title: "Green Valley Township - Premium Plots in Hyderabad",
    seo_description: "Discover premium residential plots in Green Valley Township with world-class amenities",
    views_count: 1250,
    inquiries_count: 89,
    created_at: "2024-01-15T00:00:00Z",
    updated_at: "2024-11-20T00:00:00Z"
  },
  {
    id: "2", 
    name: "Sunrise Heights",
    slug: "sunrise-heights",
    description: "Luxury hilltop township with panoramic city views and premium amenities",
    detailed_description: "Elevated living at its finest with breathtaking views, premium amenities, and strategic location for the discerning few.",
    tagline: "Rise Above the Ordinary",
    location: "Jubilee Hills, Hyderabad", 
    address: "Hill No. 7, Jubilee Hills Road, Hyderabad - 500033",
    total_area_acres: 75,
    total_plots: 200,
    available_plots: 140,
    sold_plots: 60,
    price_range_min: 5000000,
    price_range_max: 15000000,
    price_per_sqft_min: 8000,
    price_per_sqft_max: 12000,
    images: [
      "/luxury-penthouse-skyline-view.jpg",
      "/professional-commercial-office-space.jpg",
      "/elegant-townhouse-design.jpg"
    ],
    master_plan_image: "/luxury-penthouse-skyline-view.jpg",
    brochure_url: "/brochures/sunrise-heights-brochure.pdf",
    amenities: [
      "Infinity Pool",
      "Spa & Wellness Center",
      "Golf Course",
      "Wine Cellar",
      "Concierge Service",
      "Helipad",
      "Premium Clubhouse",
      "Valet Parking"
    ],
    nearby_facilities: [
      "Financial District - 5km",
      "Luxury Mall - 2km",
      "Five-Star Hotels - 1km", 
      "Premium Schools - 2km",
      "Multi-specialty Hospital - 3km",
      "Business Hub - 4km"
    ],
    unique_features: [
      "Panoramic City Views",
      "Smart Home Integration", 
      "Private Elevators",
      "Landscape Architecture",
      "Premium Security Systems"
    ],
    developer_name: "Shree Taj Premium Developments",
    project_status: "ready",
    possession_date: "2024-06-30",
    approval_numbers: ["DTCP/2023/002", "RERA/AP/002/2023"],
    is_featured: true,
    is_premium: true, 
    launch_date: "2023-03-01",
    seo_title: "Sunrise Heights - Luxury Township in Jubilee Hills",
    seo_description: "Experience luxury living in premium hilltop township with city views",
    views_count: 2100,
    inquiries_count: 156,
    created_at: "2023-03-01T00:00:00Z",
    updated_at: "2024-11-20T00:00:00Z"
  }
]

export default function TownshipsPage() {
  const [townships, setTownships] = useState<Township[]>([])
  const [filteredTownships, setFilteredTownships] = useState<Township[]>([])
  const [filters, setFilters] = useState({
    location: "",
    priceRange: "",
    status: "",
    amenities: ""
  })
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadTownships()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [townships, filters])

  const loadTownships = async () => {
    try {
      const { data, error } = await DatabaseService.getTownships()

      if (error) {
        console.error('API error:', error)
        setTownships(mockTownships)
      } else {
        setTownships(data || [])
      }
    } catch (error) {
      console.error('Error loading townships:', error)
      setTownships(mockTownships)
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = [...townships]
    
    if (filters.location) {
      filtered = filtered.filter(township => 
        township.location.toLowerCase().includes(filters.location.toLowerCase())
      )
    }
    
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number)
      filtered = filtered.filter(township => {
        const avgPrice = ((township.price_range_min || 0) + (township.price_range_max || 0)) / 2
        return max ? (avgPrice >= min && avgPrice <= max) : avgPrice >= min
      })
    }
    
    if (filters.status) {
      filtered = filtered.filter(township => township.project_status === filters.status)
    }
    
    if (filters.amenities) {
      filtered = filtered.filter(township =>
        township.amenities.some(amenity => 
          amenity.toLowerCase().includes(filters.amenities.toLowerCase())
        )
      )
    }
    
    setFilteredTownships(filtered)
  }

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => {
    setFilters({ location: "", priceRange: "", status: "", amenities: "" })
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading townships...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <div className="pt-16 md:pt-20">
        <div className="relative min-h-[50vh] md:min-h-[60vh] flex items-center">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('/planned-community-township-parks-amenities-gated-s.jpg')`
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
          </div>
          
          <div className="relative z-10 w-full px-4 py-16 md:py-24">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white drop-shadow-2xl">
                Premium Townships
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-6 drop-shadow-lg max-w-2xl">
                Discover planned communities designed for modern living with world-class amenities
              </p>
              <div className="flex flex-wrap gap-4 text-white/80">
                <div className="flex items-center gap-2">
                  <Home size={20} />
                  <span>{townships.length} Townships Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp size={20} />
                  <span>Premium Locations</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-8 md:py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
            
            {/* Sidebar Filters */}
            <aside className={`${showMobileFilters ? "block" : "hidden"} lg:block lg:w-80 flex-shrink-0`}>
              <div className="bg-card rounded-xl p-6 shadow-lg border border-border sticky top-32">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2">
                    <Filter size={20} className="text-primary" />
                    <h3 className="text-lg font-bold">Filter Townships</h3>
                  </div>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="lg:hidden hover:bg-muted rounded-lg p-1"
                  >
                    ×
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Location Filter */}
                  <div>
                    <label className="block text-sm font-semibold mb-3">Location</label>
                    <select
                      value={filters.location}
                      onChange={(e) => handleFilterChange("location", e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">All Locations</option>
                      <option value="hyderabad">Hyderabad</option>
                      <option value="jubilee hills">Jubilee Hills</option>
                      <option value="green valley">Green Valley</option>
                      <option value="gachibowli">Gachibowli</option>
                      <option value="madhapur">Madhapur</option>
                    </select>
                  </div>

                  {/* Price Range Filter */}
                  <div>
                    <label className="block text-sm font-semibold mb-3">Price Range</label>
                    <select
                      value={filters.priceRange}
                      onChange={(e) => handleFilterChange("priceRange", e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">All Prices</option>
                      <option value="0-2000000">Under ₹20 Lakhs</option>
                      <option value="2000000-5000000">₹20L - ₹50L</option>
                      <option value="5000000-10000000">₹50L - ₹1Cr</option>
                      <option value="10000000-99999999">Above ₹1Cr</option>
                    </select>
                  </div>

                  {/* Project Status Filter */}
                  <div>
                    <label className="block text-sm font-semibold mb-3">Project Status</label>
                    <select
                      value={filters.status}
                      onChange={(e) => handleFilterChange("status", e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">All Status</option>
                      <option value="ready">Ready to Move</option>
                      <option value="construction">Under Construction</option>
                      <option value="approved">Approved</option>
                      <option value="planning">Planning Phase</option>
                    </select>
                  </div>

                  {/* Amenities Filter */}
                  <div>
                    <label className="block text-sm font-semibold mb-3">Amenities</label>
                    <input
                      type="text"
                      placeholder="Search amenities..."
                      value={filters.amenities}
                      onChange={(e) => handleFilterChange("amenities", e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  {/* Clear Filters */}
                  {(filters.location || filters.priceRange || filters.status || filters.amenities) && (
                    <button
                      onClick={clearFilters}
                      className="w-full bg-muted text-foreground py-2 rounded-lg hover:bg-muted/70 transition-colors"
                    >
                      Clear All Filters
                    </button>
                  )}
                </div>
              </div>
            </aside>

            {/* Township Grid */}
            <div className="flex-1">
              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="lg:hidden mb-6 flex items-center gap-2 bg-muted text-foreground py-2 px-4 rounded-lg w-full justify-center hover:bg-muted/70 transition-colors"
              >
                <Filter size={18} />
                {showMobileFilters ? "Hide Filters" : "Show Filters"}
              </button>

              <div className="flex justify-between items-center mb-6">
                <p className="text-muted-foreground font-medium">
                  Showing <span className="text-primary font-bold">{filteredTownships.length}</span> of{" "}
                  <span className="text-primary font-bold">{townships.length}</span> townships
                </p>
              </div>

              {filteredTownships.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {filteredTownships.map((township) => (
                    <div key={township.id} className="bg-card rounded-xl overflow-hidden shadow-lg border border-border hover:shadow-xl transition-all duration-300 group">
                      {/* Image */}
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={township.images[0]}
                          alt={township.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            const target = e.currentTarget as HTMLImageElement;
                            target.src = '/planned-community-township-parks-amenities-gated-s.jpg';
                          }}
                        />
                        <div className="absolute top-4 left-4 flex gap-2">
                          {township.is_featured && (
                            <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold">
                              Featured
                            </span>
                          )}
                          {township.is_premium && (
                            <span className="bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold">
                              Premium
                            </span>
                          )}
                        </div>
                        <div className="absolute top-4 right-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            township.project_status === 'ready' ? 'bg-green-500 text-white' :
                            township.project_status === 'construction' ? 'bg-orange-500 text-white' :
                            'bg-gray-500 text-white'
                          }`}>
                            {township.project_status === 'ready' ? 'Ready to Move' :
                             township.project_status === 'construction' ? 'Under Construction' :
                             township.project_status === 'approved' ? 'Approved' : 'Planning'}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <div className="mb-4">
                          <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                            {township.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-2">{township.tagline}</p>
                          <div className="flex items-center text-sm text-muted-foreground mb-3">
                            <MapPin size={16} className="mr-1" />
                            {township.location}
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {township.description}
                          </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-muted/50 rounded-lg">
                          <div className="text-center">
                            <p className="text-lg font-bold text-primary">{township.total_plots}</p>
                            <p className="text-xs text-muted-foreground">Total Plots</p>
                          </div>
                          <div className="text-center">
                            <p className="text-lg font-bold text-accent">{township.available_plots}</p>
                            <p className="text-xs text-muted-foreground">Available</p>
                          </div>
                          <div className="text-center">
                            <p className="text-lg font-bold text-orange-600">{township.sold_plots}</p>
                            <p className="text-xs text-muted-foreground">Sold</p>
                          </div>
                        </div>

                        {/* Price Range */}
                        <div className="mb-4">
                          <p className="text-sm text-muted-foreground mb-1">Price Range</p>
                          <p className="text-lg font-bold">
                            {formatPrice(township.price_range_min || 0)} - {formatPrice(township.price_range_max || 0)}
                          </p>
                        </div>

                        {/* Amenities Preview */}
                        <div className="mb-4">
                          <p className="text-sm font-semibold mb-2">Key Amenities</p>
                          <div className="flex flex-wrap gap-1">
                            {township.amenities.slice(0, 4).map((amenity, index) => (
                              <span key={index} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                                {amenity}
                              </span>
                            ))}
                            {township.amenities.length > 4 && (
                              <span className="text-xs text-muted-foreground px-2 py-1">
                                +{township.amenities.length - 4} more
                              </span>
                            )}
                          </div>
                        </div>

                        {/* CTA */}
                        <Link
                          href={`/townships/${township.slug}`}
                          className="block w-full bg-primary text-white text-center py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                        >
                          Explore Township
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="mb-4">
                    <Home size={48} className="mx-auto text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">No Townships Found</h3>
                  <p className="text-muted-foreground mb-4">
                    No townships match your current filters. Try adjusting your search criteria.
                  </p>
                  <button
                    onClick={clearFilters}
                    className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}