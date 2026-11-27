// API service to replace Supabase with Django REST API
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://shreetajrealtor.pythonanywhere.com/api'

export interface MediaUpload {
  id: number
  image: string
  caption?: string
  is_featured: boolean
  display_order: number
  uploaded_at: string
}

export interface Property {
  id: number
  title: string
  slug: string
  description?: string
  price: number
  price_per_sqft?: number
  location: string
  address?: string
  coordinates?: string
  type: 'flat' | 'commercial' | 'duplex' | 'land' | 'villa'
  bedrooms?: number
  bathrooms?: number
  area_sqft: number
  carpet_area?: number
  built_up_area?: number
  floor_number?: number
  total_floors?: number
  parking_spaces?: number
  furnished_status?: 'furnished' | 'semi_furnished' | 'unfurnished'
  possession_status?: 'ready_to_move' | 'under_construction' | 'new_launch'
  images: string[]
  image_uploads?: MediaUpload[]
  featured_image?: MediaUpload | null
  floor_plan_images: string[]
  amenities: string[]
  nearby_facilities: string[]
  is_featured: boolean
  is_premium: boolean
  status: 'active' | 'sold' | 'pending' | 'draft' | 'archived'
  views_count: number
  inquiries_count: number
  seo_title?: string
  seo_description?: string
  created_by?: number
  created_at: string
  updated_at: string
}

export interface Township {
  id: number
  name: string
  slug: string
  description?: string
  detailed_description?: string
  tagline?: string
  location: string
  address?: string
  coordinates?: string
  total_area_acres?: number
  total_plots: number
  available_plots: number
  sold_plots: number
  price_range_min?: number
  price_range_max?: number
  price_per_sqft_min?: number
  price_per_sqft_max?: number
  images: string[]
  image_uploads?: MediaUpload[]
  featured_image?: MediaUpload | null
  master_plan_image?: string
  brochure_url?: string
  video_url?: string
  amenities: string[]
  nearby_facilities: string[]
  unique_features: string[]
  developer_name?: string
  project_status: 'planning' | 'approved' | 'construction' | 'ready' | 'completed'
  possession_date?: string
  approval_numbers: string[]
  is_featured: boolean
  is_premium: boolean
  launch_date?: string
  seo_title?: string
  seo_description?: string
  views_count: number
  inquiries_count: number
  created_by?: number
  created_at: string
  updated_at: string
}

export interface Plot {
  id: number
  township: number
  plot_number: string
  plot_category: 'residential' | 'commercial' | 'mixed_use'
  area_sqft: number
  area_gunta?: number
  dimensions?: string
  shape: string
  facing: 'north' | 'south' | 'east' | 'west' | 'northeast' | 'northwest' | 'southeast' | 'southwest'
  base_price: number
  price_per_sqft: number
  corner_charges: number
  development_charges: number
  maintenance_charges: number
  total_price: number
  block_name?: string
  sector?: string
  row_number?: number
  column_number?: number
  coordinates_x?: number
  coordinates_y?: number
  is_corner_plot: boolean
  is_park_facing: boolean
  is_main_road_facing: boolean
  special_features: string[]
  status: 'available' | 'blocked' | 'booked' | 'sold' | 'hold' | 'reserved'
  booking_date?: string
  sold_date?: string
  registration_date?: string
  customer_name?: string
  customer_phone?: string
  customer_email?: string
  agreement_number?: string
  receipt_numbers: string[]
  documents: string[]
  views_count: number
  inquiries_count: number
  created_by?: number
  created_at: string
  updated_at: string
  township_name?: string
  township_location?: string
}

export interface Inquiry {
  id: number
  property?: number
  township?: number
  plot?: number
  name: string
  email?: string
  phone: string
  address?: string
  occupation?: string
  inquiry_type: 'general' | 'site_visit' | 'price_inquiry' | 'documentation' | 'booking_interest'
  message?: string
  preferred_contact_method: string
  preferred_contact_time?: string
  budget_range?: string
  timeline?: string
  lead_status: 'new' | 'contacted' | 'qualified' | 'interested' | 'negotiating' | 'closed_won' | 'closed_lost'
  lead_score: number
  assigned_to?: number
  follow_up_date?: string
  next_action?: string
  call_attempts: number
  last_contacted?: string
  conversion_probability: number
  source: string
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  notes: string[]
  tags: string[]
  created_at: string
  updated_at: string
  property_title?: string
  property_location?: string
  township_name?: string
  township_location?: string
  plot_number?: string
}

class ApiService {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    })

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    
    // Handle paginated responses from Django REST Framework
    if (data && typeof data === 'object' && 'results' in data && Array.isArray(data.results)) {
      return data.results as T
    }
    
    return data
  }

  // Properties
  async getProperties(filters?: {
    type?: string
    status?: string
    price_min?: number
    price_max?: number
    search?: string
    is_featured?: boolean
    is_premium?: boolean
  }): Promise<Property[]> {
    const params = new URLSearchParams()
    if (filters?.type) params.append('type', filters.type)
    if (filters?.status) params.append('status', filters.status)
    if (filters?.price_min) params.append('price_min', filters.price_min.toString())
    if (filters?.price_max) params.append('price_max', filters.price_max.toString())
    if (filters?.search) params.append('search', filters.search)
    if (filters?.is_featured !== undefined) params.append('is_featured', filters.is_featured.toString())
    if (filters?.is_premium !== undefined) params.append('is_premium', filters.is_premium.toString())

    const query = params.toString()
    return this.request<Property[]>(`/properties/${query ? `?${query}` : ''}`)
  }

  async getPropertyById(id: number): Promise<Property> {
    return this.request<Property>(`/properties/${id}/`)
  }

  async trackPropertyView(id: number, anonymousUserId?: string): Promise<{ status: string }> {
    return this.request<{ status: string }>(`/properties/${id}/track_view/`, {
      method: 'POST',
      body: JSON.stringify({ anonymous_user_id: anonymousUserId }),
    })
  }

  // Townships
  async getTownships(filters?: {
    project_status?: string
    is_featured?: boolean
    is_premium?: boolean
    price_min?: number
    price_max?: number
    search?: string
  }): Promise<Township[]> {
    const params = new URLSearchParams()
    if (filters?.project_status) params.append('project_status', filters.project_status)
    if (filters?.is_featured !== undefined) params.append('is_featured', filters.is_featured.toString())
    if (filters?.is_premium !== undefined) params.append('is_premium', filters.is_premium.toString())
    if (filters?.price_min) params.append('price_min', filters.price_min.toString())
    if (filters?.price_max) params.append('price_max', filters.price_max.toString())
    if (filters?.search) params.append('search', filters.search)

    const query = params.toString()
    return this.request<Township[]>(`/townships/${query ? `?${query}` : ''}`)
  }

  async getTownshipById(id: number): Promise<Township> {
    return this.request<Township>(`/townships/${id}/`)
  }

  async getTownshipBySlug(slug: string): Promise<Township> {
    // This would require a custom endpoint or filtering
    const townships = await this.getTownships()
    const township = townships.find(t => t.slug === slug)
    if (!township) {
      throw new Error('Township not found')
    }
    return township
  }

  // Plots
  async getPlotsByTownship(townshipId: number): Promise<Plot[]> {
    return this.request<Plot[]>(`/plots/?township=${townshipId}`)
  }

  async getPlotById(id: number): Promise<Plot> {
    return this.request<Plot>(`/plots/${id}/`)
  }

  // Inquiries
  async createInquiry(inquiry: Omit<Inquiry, 'id' | 'created_at' | 'updated_at' | 'property_title' | 'property_location' | 'township_name' | 'township_location' | 'plot_number'>): Promise<Inquiry> {
    return this.request<Inquiry>('/inquiries/', {
      method: 'POST',
      body: JSON.stringify(inquiry),
    })
  }

  async getInquiries(filters?: {
    inquiry_type?: string
    lead_status?: string
    assigned_to?: number
  }): Promise<Inquiry[]> {
    const params = new URLSearchParams()
    if (filters?.inquiry_type) params.append('inquiry_type', filters.inquiry_type)
    if (filters?.lead_status) params.append('lead_status', filters.lead_status)
    if (filters?.assigned_to) params.append('assigned_to', filters.assigned_to.toString())

    const query = params.toString()
    return this.request<Inquiry[]>(`/inquiries/${query ? `?${query}` : ''}`)
  }

  async updateInquiry(id: number, inquiry: Partial<Inquiry>): Promise<Inquiry> {
    return this.request<Inquiry>(`/inquiries/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify(inquiry),
    })
  }

  async updateInquiryStatus(id: number, lead_status: string): Promise<Inquiry> {
    return this.request<Inquiry>(`/inquiries/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify({ lead_status }),
    })
  }
}

export const apiService = new ApiService()