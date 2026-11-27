"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { 
  MapPin, 
  Calendar, 
  TrendingUp, 
  Phone, 
  Mail, 
  MessageCircle,
  CheckCircle,
  Clock,
  AlertCircle,
  X,
  Grid,
  List,
  Filter,
  Search,
  Download,
  Share2,
  Heart,
  Car,
  Wifi,
  Shield,
  Zap
} from "lucide-react"
import { DatabaseService } from "@/lib/database-service"
import type { Township, Plot } from "@/lib/api-service"

// Mock data for township and plots
const mockTownship: Township = {
  id: "1",
  name: "Green Valley Township",
  slug: "green-valley-township",
  description: "Premium residential township with modern amenities and green spaces",
  detailed_description: `Experience the perfect blend of nature and luxury at Green Valley Township. Our thoughtfully planned community spans across 50 acres of pristine land, featuring world-class amenities, lush green spaces, and modern infrastructure designed for the discerning homeowner.

Located in the heart of Hyderabad's fastest-growing corridor, Green Valley offers the perfect balance of tranquility and connectivity. With wide roads, underground utilities, and eco-friendly design principles, every aspect of this township has been carefully crafted to provide a superior living experience.

Our commitment to sustainable development includes rainwater harvesting, solar power integration, and extensive landscaping that maintains the natural beauty of the area while providing all modern conveniences.`,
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
    "/beautiful-family-villa-exterior.jpg",
    "/professional-commercial-office-space.jpg"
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
    "Jogging Track",
    "Tennis Court",
    "Basketball Court",
    "Community Hall",
    "Parking"
  ],
  nearby_facilities: [
    "Metro Station - 2km",
    "International Airport - 15km", 
    "IT Hub - 8km",
    "Shopping Mall - 3km",
    "Hospitals - 1.5km",
    "Schools - 1km",
    "Banks - 1km",
    "Restaurants - 500m"
  ],
  unique_features: [
    "Eco-friendly Design",
    "Rainwater Harvesting",
    "Solar Power Integration",
    "Wide Roads (40ft)",
    "Underground Utilities",
    "CCTV Surveillance",
    "Smart Infrastructure",
    "Green Belt"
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
}

// Generate mock plots data
const generateMockPlots = (): Plot[] => {
  const plots: Plot[] = []
  const sectors = ['A', 'B', 'C', 'D', 'E']
  const facings = ['north', 'south', 'east', 'west', 'northeast', 'northwest', 'southeast', 'southwest'] as const
  const statuses = ['available', 'blocked', 'booked', 'sold'] as const
  
  for (let i = 1; i <= 150; i++) {
    const sector = sectors[Math.floor((i - 1) / 30)]
    const plotInSector = ((i - 1) % 30) + 1
    const plotNumber = `${sector}${plotInSector.toString().padStart(2, '0')}`
    
    const area = [1200, 1500, 1800, 2000, 2400][Math.floor(Math.random() * 5)]
    const pricePerSqft = Math.floor(Math.random() * 3000) + 4500 // 4500-7500
    const basePrice = area * pricePerSqft
    const isCorner = Math.random() < 0.2
    const cornerCharges = isCorner ? basePrice * 0.1 : 0
    const developmentCharges = basePrice * 0.05
    
    plots.push({
      id: `plot-${i}`,
      township_id: "1",
      plot_number: plotNumber,
      plot_category: 'residential',
      area_sqft: area,
      area_gunta: area / 1089, // 1 gunta = 1089 sqft
      dimensions: area === 1200 ? "30x40" : area === 1500 ? "30x50" : area === 1800 ? "36x50" : area === 2000 ? "40x50" : "40x60",
      shape: isCorner ? "corner" : "rectangular",
      facing: facings[Math.floor(Math.random() * facings.length)],
      base_price: basePrice,
      price_per_sqft: pricePerSqft,
      corner_charges: cornerCharges,
      development_charges: developmentCharges,
      maintenance_charges: 0,
      total_price: basePrice + cornerCharges + developmentCharges,
      block_name: `Block ${sector}`,
      sector: sector,
      row_number: Math.floor((plotInSector - 1) / 6) + 1,
      column_number: ((plotInSector - 1) % 6) + 1,
      coordinates_x: ((plotInSector - 1) % 6) * 60 + 30,
      coordinates_y: Math.floor((plotInSector - 1) / 6) * 60 + 30,
      is_corner_plot: isCorner,
      is_park_facing: Math.random() < 0.3,
      is_main_road_facing: Math.random() < 0.4,
      special_features: isCorner ? ["Corner Plot"] : Math.random() < 0.3 ? ["Park Facing"] : Math.random() < 0.2 ? ["Main Road"] : [],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      booking_date: Math.random() < 0.3 ? "2024-10-15" : undefined,
      sold_date: undefined,
      registration_date: undefined,
      customer_name: undefined,
      customer_phone: undefined,
      customer_email: undefined,
      agreement_number: undefined,
      receipt_numbers: [],
      documents: [],
      views_count: Math.floor(Math.random() * 50),
      inquiries_count: Math.floor(Math.random() * 10),
      created_at: "2024-01-15T00:00:00Z",
      updated_at: "2024-11-20T00:00:00Z"
    })
  }
  
  return plots
}

export default function TownshipDetailPage() {
  const params = useParams()
  const slug = params?.slug as string
  
  const [township, setTownship] = useState<Township | null>(null)
  const [plots, setPlots] = useState<Plot[]>([])
  const [filteredPlots, setFilteredPlots] = useState<Plot[]>([])
  const [selectedPlot, setSelectedPlot] = useState<Plot | null>(null)
  const [selectedPlots, setSelectedPlots] = useState<Plot[]>([])
  const [showInquiryModal, setShowInquiryModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid')
  
  const [filters, setFilters] = useState({
    status: 'available',
    priceRange: '',
    facing: '',
    area: '',
    sector: ''
  })
  
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    inquiry_type: 'general' as const
  })

  useEffect(() => {
    loadTownshipData()
  }, [slug])

  useEffect(() => {
    applyFilters()
  }, [plots, filters])

  const loadTownshipData = async () => {
    try {
      // Load township by slug
      const { data: townships, error: townshipError } = await DatabaseService.getTownships()
      const townshipData = townships?.find(t => t.slug === slug) || null

      if (townshipError) {
        console.error('API Township error:', townshipError)
      }

      if (!townshipData) {
        setTownship(mockTownship)
      } else {
        setTownship(townshipData)
      }

      const plotsData = await DatabaseService.getPlotsByTownship(townshipData ? Number(townshipData.id) : 1)
      setPlots(plotsData.data || generateMockPlots())
    } catch (error) {
      console.error('Error loading township data:', error)
      setTownship(mockTownship)
      setPlots(generateMockPlots())
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = [...plots]
    
    if (filters.status) {
      filtered = filtered.filter(plot => plot.status === filters.status)
    }
    
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number)
      filtered = filtered.filter(plot => {
        return max ? (plot.total_price >= min && plot.total_price <= max) : plot.total_price >= min
      })
    }
    
    if (filters.facing) {
      filtered = filtered.filter(plot => plot.facing === filters.facing)
    }
    
    if (filters.area) {
      filtered = filtered.filter(plot => plot.area_sqft.toString() === filters.area)
    }
    
    if (filters.sector) {
      filtered = filtered.filter(plot => plot.sector === filters.sector)
    }
    
    setFilteredPlots(filtered)
  }

  const handlePlotSelect = (plot: Plot) => {
    if (plot.status !== 'available') return
    
    setSelectedPlot(plot)
    
    // Add to selected plots if not already selected
    if (!selectedPlots.find(p => p.id === plot.id)) {
      setSelectedPlots(prev => [...prev, plot])
    }
  }

  const handlePlotDeselect = (plotId: string) => {
    setSelectedPlots(prev => prev.filter(p => p.id !== plotId))
    if (selectedPlot?.id === plotId) {
      setSelectedPlot(null)
    }
  }

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const inquiryData = {
        name: inquiryForm.name.trim(),
        email: inquiryForm.email.trim(),
        phone: inquiryForm.phone.trim(),
        inquiry_type: inquiryForm.inquiry_type,
        message: inquiryForm.message.trim(),
        preferred_contact_method: 'phone',
        preferred_contact_time: 'morning',
        budget_range: '',
        township: township?.id ? parseInt(township.id) : undefined,
        plot: selectedPlots.length > 0 ? selectedPlots[0].id : undefined, // Send first selected plot
        source: 'website',
        lead_status: 'new',
        lead_score: 0,
        call_attempts: 0,
        conversion_probability: 0,
        notes: selectedPlots.length > 1 ? [`Also interested in plots: ${selectedPlots.slice(1).map(p => p.plot_number).join(', ')}`] : [],
        tags: [],
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://shreetajrealtor.pythonanywhere.com/api'}/inquiries/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(inquiryData),
      })

      if (!response.ok) {
        throw new Error('Failed to submit inquiry')
      }

      // Reset form and close modal
      setInquiryForm({ name: '', phone: '', email: '', message: '', inquiry_type: 'general' })
      setSelectedPlots([])
      setShowInquiryModal(false)
      
      // Show success message
      alert('Inquiry submitted successfully! We will contact you soon.')
    } catch (error) {
      console.error('Error submitting inquiry:', error)
      alert('Failed to submit inquiry. Please try again.')
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500'
      case 'blocked': return 'bg-yellow-500'
      case 'booked': return 'bg-orange-500'
      case 'sold': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  if (loading || !township) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading township details...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-16 md:pt-20">
        {/* Hero Gallery */}
        <div className="relative h-[60vh] overflow-hidden">
          <div className="relative w-full h-full">
            <img
              src={township.images[activeImageIndex]}
              alt={township.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement;
                target.src = '/planned-community-township-parks-amenities-gated-s.jpg';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            
            {/* Image Navigation */}
            {township.images.length > 1 && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {township.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === activeImageIndex ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
          
          {/* Township Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-wrap gap-2 mb-4">
                {township.is_featured && (
                  <span className="bg-primary px-3 py-1 rounded-full text-xs font-semibold">
                    Featured
                  </span>
                )}
                {township.is_premium && (
                  <span className="bg-accent px-3 py-1 rounded-full text-xs font-semibold">
                    Premium
                  </span>
                )}
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  township.project_status === 'ready' ? 'bg-green-500' :
                  township.project_status === 'construction' ? 'bg-orange-500' :
                  'bg-gray-500'
                }`}>
                  {township.project_status === 'ready' ? 'Ready to Move' :
                   township.project_status === 'construction' ? 'Under Construction' :
                   'Planning Phase'}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{township.name}</h1>
              <p className="text-xl mb-4">{township.tagline}</p>
              <div className="flex items-center text-lg mb-4">
                <MapPin size={20} className="mr-2" />
                {township.location}
              </div>
              <div className="flex flex-wrap gap-4 text-lg">
                <div>{township.total_plots} Total Plots</div>
                <div className="text-accent">{township.available_plots} Available</div>
                <div className="text-orange-400">{township.sold_plots} Sold</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Township Overview */}
              <section>
                <h2 className="text-2xl font-bold mb-4">About {township.name}</h2>
                <div className="prose max-w-none">
                  <p className="text-muted-foreground whitespace-pre-line">
                    {township.detailed_description}
                  </p>
                </div>
              </section>

              {/* Amenities */}
              <section>
                <h2 className="text-2xl font-bold mb-6">World-Class Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {township.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-card rounded-lg border">
                      <CheckCircle size={20} className="text-accent flex-shrink-0" />
                      <span className="text-sm font-medium">{amenity}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Nearby Facilities */}
              <section>
                <h2 className="text-2xl font-bold mb-6">Nearby Facilities</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {township.nearby_facilities.map((facility, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-card rounded-lg border">
                      <MapPin size={18} className="text-primary flex-shrink-0" />
                      <span className="text-sm">{facility}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Plot Selection Area */}
              <section>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold">Select Your Plot</h2>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-lg border ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-background'}`}
                    >
                      <Grid size={20} />
                    </button>
                    <button
                      onClick={() => setViewMode('map')}
                      className={`p-2 rounded-lg border ${viewMode === 'map' ? 'bg-primary text-white' : 'bg-background'}`}
                    >
                      <List size={20} />
                    </button>
                  </div>
                </div>

                {/* Plot Filters */}
                <div className="bg-card p-4 rounded-lg border mb-6">
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <select
                      value={filters.status}
                      onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                      className="px-3 py-2 border border-border rounded-lg text-sm"
                    >
                      <option value="">All Status</option>
                      <option value="available">Available</option>
                      <option value="blocked">Blocked</option>
                      <option value="booked">Booked</option>
                      <option value="sold">Sold</option>
                    </select>
                    
                    <select
                      value={filters.sector}
                      onChange={(e) => setFilters(prev => ({ ...prev, sector: e.target.value }))}
                      className="px-3 py-2 border border-border rounded-lg text-sm"
                    >
                      <option value="">All Sectors</option>
                      <option value="A">Sector A</option>
                      <option value="B">Sector B</option>
                      <option value="C">Sector C</option>
                      <option value="D">Sector D</option>
                      <option value="E">Sector E</option>
                    </select>
                    
                    <select
                      value={filters.area}
                      onChange={(e) => setFilters(prev => ({ ...prev, area: e.target.value }))}
                      className="px-3 py-2 border border-border rounded-lg text-sm"
                    >
                      <option value="">All Areas</option>
                      <option value="1200">1200 Sq Ft</option>
                      <option value="1500">1500 Sq Ft</option>
                      <option value="1800">1800 Sq Ft</option>
                      <option value="2000">2000 Sq Ft</option>
                      <option value="2400">2400 Sq Ft</option>
                    </select>
                    
                    <select
                      value={filters.facing}
                      onChange={(e) => setFilters(prev => ({ ...prev, facing: e.target.value }))}
                      className="px-3 py-2 border border-border rounded-lg text-sm"
                    >
                      <option value="">All Facing</option>
                      <option value="north">North</option>
                      <option value="south">South</option>
                      <option value="east">East</option>
                      <option value="west">West</option>
                    </select>
                    
                    <select
                      value={filters.priceRange}
                      onChange={(e) => setFilters(prev => ({ ...prev, priceRange: e.target.value }))}
                      className="px-3 py-2 border border-border rounded-lg text-sm"
                    >
                      <option value="">All Prices</option>
                      <option value="0-3000000">Under ₹30L</option>
                      <option value="3000000-5000000">₹30L - ₹50L</option>
                      <option value="5000000-8000000">₹50L - ₹80L</option>
                      <option value="8000000-99999999">Above ₹80L</option>
                    </select>
                  </div>
                </div>

                {/* Plot Grid/Map */}
                {viewMode === 'grid' && (
                  <div className="grid grid-cols-6 md:grid-cols-10 gap-2">
                    {filteredPlots.map((plot) => (
                      <button
                        key={plot.id}
                        onClick={() => handlePlotSelect(plot)}
                        disabled={plot.status !== 'available'}
                        className={`
                          aspect-square rounded-lg border-2 text-xs font-semibold transition-all
                          ${selectedPlots.find(p => p.id === plot.id) ? 'ring-2 ring-primary' : ''}
                          ${plot.status === 'available' ? 'hover:scale-105 cursor-pointer' : 'cursor-not-allowed'}
                          ${getStatusColor(plot.status)} text-white
                        `}
                        title={`${plot.plot_number} - ${plot.area_sqft} sq ft - ${formatPrice(plot.total_price)}`}
                      >
                        {plot.plot_number}
                      </button>
                    ))}
                  </div>
                )}

                {/* Status Legend */}
                <div className="flex flex-wrap gap-4 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span>Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                    <span>Blocked</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-orange-500 rounded"></div>
                    <span>Booked</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-500 rounded"></div>
                    <span>Sold</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mt-4">
                  Showing {filteredPlots.length} of {plots.length} plots
                </p>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              
              {/* Price Range */}
              <div className="bg-card p-6 rounded-xl border">
                <h3 className="text-lg font-bold mb-4">Price Range</h3>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-primary">
                    {formatPrice(township.price_range_min || 0)} - {formatPrice(township.price_range_max || 0)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    ₹{township.price_per_sqft_min?.toLocaleString()} - ₹{township.price_per_sqft_max?.toLocaleString()} per sq ft
                  </div>
                </div>
              </div>

              {/* Selected Plots */}
              {selectedPlots.length > 0 && (
                <div className="bg-card p-6 rounded-xl border">
                  <h3 className="text-lg font-bold mb-4">Selected Plots ({selectedPlots.length})</h3>
                  <div className="space-y-3 max-h-40 overflow-y-auto">
                    {selectedPlots.map((plot) => (
                      <div key={plot.id} className="flex justify-between items-center p-2 bg-muted rounded-lg">
                        <div>
                          <div className="font-semibold text-sm">{plot.plot_number}</div>
                          <div className="text-xs text-muted-foreground">{plot.area_sqft} sq ft</div>
                        </div>
                        <button
                          onClick={() => handlePlotDeselect(plot.id)}
                          className="text-red-500 hover:bg-red-100 rounded p-1"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setShowInquiryModal(true)}
                    className="w-full mt-4 bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    Enquire for Selected Plots
                  </button>
                </div>
              )}

              {/* Selected Plot Details */}
              {selectedPlot && (
                <div className="bg-card p-6 rounded-xl border">
                  <h3 className="text-lg font-bold mb-4">Plot Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Plot Number:</span>
                      <span className="font-semibold">{selectedPlot.plot_number}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Area:</span>
                      <span className="font-semibold">{selectedPlot.area_sqft} sq ft</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Dimensions:</span>
                      <span className="font-semibold">{selectedPlot.dimensions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Facing:</span>
                      <span className="font-semibold capitalize">{selectedPlot.facing}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Price per sq ft:</span>
                      <span className="font-semibold">₹{selectedPlot.price_per_sqft.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Base Price:</span>
                      <span className="font-semibold">{formatPrice(selectedPlot.base_price)}</span>
                    </div>
                    {selectedPlot.corner_charges > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Corner Charges:</span>
                        <span className="font-semibold">+{formatPrice(selectedPlot.corner_charges)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Development Charges:</span>
                      <span className="font-semibold">+{formatPrice(selectedPlot.development_charges)}</span>
                    </div>
                    <hr />
                    <div className="flex justify-between text-lg">
                      <span className="font-semibold">Total Price:</span>
                      <span className="font-bold text-primary">{formatPrice(selectedPlot.total_price)}</span>
                    </div>
                    
                    {selectedPlot.special_features.length > 0 && (
                      <div>
                        <span className="text-muted-foreground">Features:</span>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {selectedPlot.special_features.map((feature, index) => (
                            <span key={index} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="bg-card p-6 rounded-xl border">
                <h3 className="text-lg font-bold mb-4">Get in Touch</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => setShowInquiryModal(true)}
                    className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={18} />
                    Send Inquiry
                  </button>
                  <button className="w-full border border-primary text-primary py-2 rounded-lg hover:bg-primary/5 transition-colors flex items-center justify-center gap-2">
                    <Phone size={18} />
                    Call Now
                  </button>
                  <button className="w-full border border-border py-2 rounded-lg hover:bg-muted transition-colors flex items-center justify-center gap-2">
                    <Download size={18} />
                    Download Brochure
                  </button>
                </div>
              </div>

              {/* Project Info */}
              <div className="bg-card p-6 rounded-xl border">
                <h3 className="text-lg font-bold mb-4">Project Information</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Developer:</span>
                    <span className="font-semibold">{township.developer_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Area:</span>
                    <span className="font-semibold">{township.total_area_acres} acres</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Possession:</span>
                    <span className="font-semibold">
                      {township.possession_date ? new Date(township.possession_date).toLocaleDateString() : 'TBA'}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Approvals:</span>
                    <div className="mt-1 space-y-1">
                      {township.approval_numbers.map((approval, index) => (
                        <div key={index} className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                          {approval}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inquiry Modal */}
      {showInquiryModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Send Inquiry</h3>
                <button
                  onClick={() => setShowInquiryModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={24} />
                </button>
              </div>
              
              {selectedPlots.length > 0 && (
                <div className="mb-4 p-3 bg-gray-100 rounded-lg">
                  <p className="text-sm font-semibold mb-2">Selected Plots:</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedPlots.map((plot) => (
                      <span key={plot.id} className="text-xs bg-primary text-white px-2 py-1 rounded">
                        {plot.plot_number}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name *</label>
                  <input
                    type="text"
                    required
                    value={inquiryForm.name}
                    onChange={(e) => setInquiryForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={inquiryForm.phone}
                    onChange={(e) => setInquiryForm(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={inquiryForm.email}
                    onChange={(e) => setInquiryForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Inquiry Type</label>
                  <select
                    value={inquiryForm.inquiry_type}
                    onChange={(e) => setInquiryForm(prev => ({ ...prev, inquiry_type: e.target.value as any }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="site_visit">Site Visit</option>
                    <option value="price_inquiry">Price Inquiry</option>
                    <option value="booking_interest">Booking Interest</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    rows={4}
                    value={inquiryForm.message}
                    onChange={(e) => setInquiryForm(prev => ({ ...prev, message: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Tell us about your requirements..."
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowInquiryModal(false)}
                    className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-primary/90"
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}