import { apiService, type Property, type Township, type Plot, type Inquiry } from './api-service'

export class DatabaseService {
  // Properties
  static async getProperties(filters?: {
    property_type?: string
    status?: string
    price_range?: { min?: number; max?: number }
    location?: string
  }) {
    try {
      const result = await apiService.getProperties({
        type: filters?.property_type,
        status: filters?.status,
        price_min: filters?.price_range?.min,
        price_max: filters?.price_range?.max,
        search: filters?.location,
      })
      return { data: result, error: null }
    } catch (error) {
      console.error('Error loading properties:', error)
      return { data: [], error }
    }
  }

  static async getPropertyById(id: string | number) {
    try {
      const result = await apiService.getPropertyById(Number(id))
      return { data: result, error: null }
    } catch (error) {
      console.error('Error loading property:', error)
      return { data: null, error }
    }
  }

  static async createProperty(property: Omit<Property, 'id' | 'created_at' | 'updated_at'>) {
    // This would require admin authentication - not implemented for frontend
    throw new Error('Property creation not available from frontend')
  }

  static async updateProperty(id: string | number, updates: Partial<Property>) {
    // This would require admin authentication - not implemented for frontend
    throw new Error('Property update not available from frontend')
  }

  static async deleteProperty(id: string | number) {
    // This would require admin authentication - not implemented for frontend
    throw new Error('Property deletion not available from frontend')
  }

  // Townships
  static async getTownships(filters?: {
    status?: string
    price_range?: { min?: number; max?: number }
    location?: string
  }) {
    try {
      const result = await apiService.getTownships({
        project_status: filters?.status,
        price_min: filters?.price_range?.min,
        price_max: filters?.price_range?.max,
        search: filters?.location,
      })
      return { data: result, error: null }
    } catch (error) {
      console.error('Error loading townships:', error)
      return { data: [], error }
    }
  }

  static async getTownshipBySlug(slug: string) {
    try {
      const result = await apiService.getTownshipBySlug(slug)
      return { data: result, error: null }
    } catch (error) {
      console.error('Error loading township:', error)
      return { data: null, error }
    }
  }

  static async getTownshipById(id: string | number) {
    try {
      const result = await apiService.getTownshipById(Number(id))
      return { data: result, error: null }
    } catch (error) {
      console.error('Error loading township:', error)
      return { data: null, error }
    }
  }

  static async createTownship(township: Omit<Township, 'id' | 'created_at' | 'updated_at'>) {
    // This would require admin authentication - not implemented for frontend
    throw new Error('Township creation not available from frontend')
  }

  static async updateTownship(id: string | number, updates: Partial<Township>) {
    // This would require admin authentication - not implemented for frontend
    throw new Error('Township update not available from frontend')
  }

  static async deleteTownship(id: string | number) {
    // This would require admin authentication - not implemented for frontend
    throw new Error('Township deletion not available from frontend')
  }

  // Plots
  static async getPlotsByTownship(townshipId: string | number) {
    try {
      const result = await apiService.getPlotsByTownship(Number(townshipId))
      return { data: result, error: null }
    } catch (error) {
      console.error('Error loading plots:', error)
      return { data: [], error }
    }
  }

  static async getPlotById(id: string | number) {
    try {
      const result = await apiService.getPlotById(Number(id))
      return { data: result, error: null }
    } catch (error) {
      console.error('Error loading plot:', error)
      return { data: null, error }
    }
  }

  static async updatePlotStatus(id: string | number, status: string) {
    // This would require admin authentication - not implemented for frontend
    throw new Error('Plot status update not available from frontend')
  }

  // Inquiries
  static async getInquiries(filters?: {
    status?: string
    inquiry_type?: string
    priority?: string
    assigned_to?: string
  }) {
    try {
      const result = await apiService.getInquiries({
        inquiry_type: filters?.inquiry_type,
        lead_status: filters?.status,
        assigned_to: filters?.assigned_to ? Number(filters.assigned_to) : undefined,
      })
      return { data: result, error: null }
    } catch (error) {
      console.error('Error loading inquiries:', error)
      return { data: [], error }
    }
  }

  static async getInquiryById(id: string | number) {
    // This would require admin authentication - not implemented for frontend
    throw new Error('Inquiry detail not available from frontend')
  }

  static async createInquiry(inquiry: Omit<Inquiry, 'id' | 'created_at' | 'updated_at' | 'property_title' | 'property_location' | 'township_name' | 'township_location' | 'plot_number'>) {
    try {
      const result = await apiService.createInquiry(inquiry)
      return { data: result, error: null }
    } catch (error) {
      console.error('Error creating inquiry:', error)
      return { data: null, error }
    }
  }

  static async updateInquiry(id: string | number, updates: Partial<Inquiry>) {
    // This would require admin authentication - not implemented for frontend
    throw new Error('Inquiry update not available from frontend')
  }

  static async updateInquiryStatus(id: string | number, status: string) {
    try {
      const result = await apiService.updateInquiryStatus(Number(id), status)
      return { data: result, error: null }
    } catch (error) {
      console.error('Error updating inquiry status:', error)
      return { data: null, error }
    }
  }

  // Communications
  static async getCommunicationsByInquiry(inquiryId: string | number) {
    // This would require admin authentication - not implemented for frontend
    throw new Error('Communications not available from frontend')
  }

  static async createCommunication(communication: {
    inquiry_id: string | number
    type: string
    message: string
    created_by?: string | number
  }) {
    // This would require admin authentication - not implemented for frontend
    throw new Error('Communication creation not available from frontend')
  }

  // Dashboard Statistics
  static async getDashboardStats() {
    // This would require admin authentication - not implemented for frontend
    throw new Error('Dashboard stats not available from frontend')
  }

  // Property Views Tracking
  static async trackPropertyView(propertyId: string | number, userId?: string) {
    try {
      const result = await apiService.trackPropertyView(Number(propertyId), userId)
      return { data: result, error: null }
    } catch (error) {
      console.error('Error tracking property view:', error)
      return { data: null, error }
    }
  }

  // Search functionality
  static async searchProperties(query: string, filters?: any) {
    try {
      const result = await apiService.getProperties({
        search: query,
        ...filters,
      })
      return { data: result, error: null }
    } catch (error) {
      console.error('Error searching properties:', error)
      return { data: [], error }
    }
  }

  static async searchTownships(query: string, filters?: any) {
    try {
      const result = await apiService.getTownships({
        search: query,
        ...filters,
      })
      return { data: result, error: null }
    } catch (error) {
      console.error('Error searching townships:', error)
      return { data: [], error }
    }
  }
}