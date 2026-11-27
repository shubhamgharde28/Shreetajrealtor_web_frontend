"use client"

import { useState } from "react"
import { X, Send, Phone, Mail, MessageSquare, MapPin, Calendar, Loader2 } from "lucide-react"

const CONTACT_API_URL = "/api/contact"

type InquiryFormProps = {
  isOpen: boolean
  onClose: () => void
  propertyId?: string
  townshipId?: string
  plotId?: string
  propertyTitle?: string
  prefillData?: {
    type?: string
    message?: string
  }
}

type InquiryFormData = {
  name: string
  email: string
  phone: string
  inquiry_type: string
  message: string
  budget_range: string
  preferred_contact: string
  preferred_time: string
  visit_date?: string
}

export default function InquiryForm({ 
  isOpen, 
  onClose, 
  propertyId, 
  townshipId, 
  plotId, 
  propertyTitle,
  prefillData 
}: InquiryFormProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    email: '',
    phone: '',
    inquiry_type: prefillData?.type || 'general_inquiry',
    message: prefillData?.message || '',
    budget_range: '',
    preferred_contact: 'phone',
    preferred_time: 'morning',
    visit_date: ''
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const validateForm = () => {
    const { name, email, phone, message } = formData
    
    if (!name.trim()) {
      alert('Please enter your name')
      return false
    }
    
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email address')
      return false
    }
    
    if (!phone.trim() || !/^[+]?[\d\s-()]+$/.test(phone)) {
      alert('Please enter a valid phone number')
      return false
    }
    
    if (!message.trim()) {
      alert('Please enter your inquiry message')
      return false
    }
    
    return true
  }

  const submitInquiry = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setLoading(true)
    
    try {
      // Send to Django API
      const apiPayload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        inquiry_type: formData.inquiry_type,
        message: formData.message.trim(),
        preferred_contact_method: formData.preferred_contact,
        preferred_contact_time: formData.preferred_time,
        budget_range: formData.budget_range,
        property: propertyId ? parseInt(propertyId) : undefined,
        township: townshipId ? parseInt(townshipId) : undefined,
        plot: plotId ? parseInt(plotId) : undefined,
        source: 'website',
        lead_status: 'new',
        lead_score: 0,
        call_attempts: 0,
        conversion_probability: 0,
        notes: [],
        tags: [],
      }

      const apiResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://shreetajrealtor.pythonanywhere.com/api'}/inquiries/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(apiPayload),
      })

      if (!apiResponse.ok) {
        console.error('API submission failed')
        alert('Failed to submit inquiry. Please try again.')
        return
      }

      setSubmitted(true)
      
      // Reset form after short delay
      setTimeout(() => {
        setSubmitted(false)
        setFormData({
          name: '',
          email: '',
          phone: '',
          inquiry_type: 'general_inquiry',
          message: '',
          budget_range: '',
          preferred_contact: 'phone',
          preferred_time: 'morning',
          visit_date: ''
        })
        onClose()
      }, 2000)
      
    } catch (error) {
      console.error('Error submitting inquiry:', error)
      alert('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send size={32} className="text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Inquiry Submitted!</h3>
          <p className="text-gray-600 mb-4">
            Thank you for your interest. Our team will contact you within 24 hours.
          </p>
          <div className="text-sm text-gray-500">
            Closing automatically...
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Property Inquiry</h2>
            {propertyTitle && (
              <p className="text-gray-600 mt-1">{propertyTitle}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            disabled={loading}
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={submitInquiry} className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="Enter your full name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                placeholder="+91 9876543210"
              />
            </div>
          </div>

          {/* Inquiry Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Inquiry Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Inquiry Type *
                </label>
                <select
                  name="inquiry_type"
                  value={formData.inquiry_type}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  <option value="general_inquiry">General Inquiry</option>
                  <option value="site_visit">Site Visit Request</option>
                  <option value="price_inquiry">Price Information</option>
                  <option value="booking_interest">Booking Interest</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget Range
                </label>
                <select
                  name="budget_range"
                  value={formData.budget_range}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  <option value="">Select budget range</option>
                  <option value="under_25">Under ₹25 Lakhs</option>
                  <option value="25_50">₹25 - ₹50 Lakhs</option>
                  <option value="50_100">₹50 Lakhs - ₹1 Crore</option>
                  <option value="100_200">₹1 - ₹2 Crores</option>
                  <option value="above_200">Above ₹2 Crores</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Message *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                placeholder="Please describe your requirements, preferred location, timeline, or any specific questions..."
              />
            </div>
          </div>

          {/* Contact Preferences */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Contact Preferences</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Contact Method
                </label>
                <select
                  name="preferred_contact"
                  value={formData.preferred_contact}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  <option value="phone">Phone Call</option>
                  <option value="email">Email</option>
                  <option value="whatsapp">WhatsApp</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Time
                </label>
                <select
                  name="preferred_time"
                  value={formData.preferred_time}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  <option value="morning">Morning (9 AM - 12 PM)</option>
                  <option value="afternoon">Afternoon (12 PM - 5 PM)</option>
                  <option value="evening">Evening (5 PM - 8 PM)</option>
                </select>
              </div>
            </div>

            {formData.inquiry_type === 'site_visit' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Visit Date
                </label>
                <input
                  type="date"
                  name="visit_date"
                  value={formData.visit_date}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <Send size={20} />
                  Submit Inquiry
                </>
              )}
            </button>
          </div>
        </form>

        {/* Contact Info */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-3">Or contact us directly:</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <a href="tel:+919876543210" className="flex items-center gap-2 text-gray-600 hover:text-primary">
              <Phone size={16} />
              +91 98765 43210
            </a>
            <a href="mailto:info@shreetajrealtor.com" className="flex items-center gap-2 text-gray-600 hover:text-primary">
              <Mail size={16} />
              info@shreetajrealtor.com
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}