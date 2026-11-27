// This file is deprecated - Supabase has been removed from the project.
// All functionality now uses Django REST API via apiService.
// If you find any imports from this file, please replace them with DatabaseService calls.

export const supabase = {} as any

// Database Types
export interface Property {
  id: string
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
  created_by?: string
  created_at: string
  updated_at: string
}

export interface Township {
  id: string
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
  created_by?: string
  created_at: string
  updated_at: string
}

export interface Plot {
  id: string
  township_id: string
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
  created_by?: string
  created_at: string
  updated_at: string
}

export interface Inquiry {
  id: string
  property_id?: string
  township_id?: string
  plot_id?: string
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
  assigned_to?: string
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
}

export interface Profile {
  id: string
  role: 'user' | 'admin' | 'sales_manager' | 'content_manager'
  full_name?: string
  phone?: string
  avatar_url?: string
  created_at: string
  updated_at: string
}