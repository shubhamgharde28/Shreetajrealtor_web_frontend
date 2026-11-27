"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Mail, Phone, MapPin, CheckCircle, Clock, Send, Loader2 } from "lucide-react"

const CONTACT_API_URL = "/api/contact"

// Hero images for carousel
const heroImages = [
  "/luxury-modern-apartment-interior.jpg",
  "/beautiful-family-villa-exterior.jpg",
  "/professional-commercial-office-space.jpg",
  "/luxury-penthouse-skyline-view.jpg",
  "/elegant-townhouse-design.jpg"
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    try {
      // Send to external API
      const apiResponse = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
        }),
      })

      if (!apiResponse.ok) {
        throw new Error('Failed to submit to API')
      }

      setSubmitted(true)
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
      setTimeout(() => setSubmitted(false), 5000)
    } catch (err) {
      console.error('Error submitting form:', err)
      setError('Failed to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-16 md:pt-20">
        {/* Hero Section with Background Image Slider */}
        <div className="relative min-h-[60vh] md:min-h-[70vh] flex items-center">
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
            <div className="max-w-6xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-black mb-4 text-white drop-shadow-2xl" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.6)'}}>Get In Touch</h1>
              <p className="text-lg md:text-xl text-white max-w-2xl mx-auto drop-shadow-lg" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.8)'}}>
                Have questions about our properties? Our team is here to help and will respond within 24 hours.
              </p>
            </div>
          </div>
        </div>

        <div className="py-12 md:py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-16">
              <div className="bg-card rounded-lg p-8 shadow-md border border-border hover:shadow-lg hover:border-primary/50 transition-all group">
                <div className="w-14 h-14 bg-primary/15 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/25 transition-all">
                  <Phone className="text-primary" size={28} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Phone</h3>
                <p className="text-muted-foreground mb-4">Call us for immediate assistance</p>
                <a href="tel:+15551234567" className="text-primary font-semibold hover:text-primary/80 text-lg">
                  +1 (555) 123-4567
                </a>
              </div>

              <div className="bg-card rounded-lg p-8 shadow-md border border-border hover:shadow-lg hover:border-accent/50 transition-all group">
                <div className="w-14 h-14 bg-accent/15 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/25 transition-all">
                  <Mail className="text-accent" size={28} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Email</h3>
                <p className="text-muted-foreground mb-4">Send us your inquiry</p>
                <a
                  href="mailto:info@shreetajrealtor.com"
                  className="text-accent font-semibold hover:text-accent/80 text-lg"
                >
                  info@shreetajrealtor.com
                </a>
              </div>

              <div className="bg-card rounded-lg p-8 shadow-md border border-border hover:shadow-lg hover:border-secondary/50 transition-all group">
                <div className="w-14 h-14 bg-secondary/15 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/25 transition-all">
                  <MapPin className="text-secondary" size={28} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Office</h3>
                <p className="text-muted-foreground">
                  123 Real Estate Avenue
                  <br />
                  Business District
                  <br />
                  City, State 12345
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              <div className="md:col-span-2">
                <div className="bg-card rounded-lg p-8 md:p-12 shadow-md border border-border">
                  <h2 className="text-3xl font-bold text-foreground mb-2">Send us a Message</h2>
                  <p className="text-muted-foreground mb-8">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background transition-all"
                        placeholder="John Doe"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background transition-all"
                          placeholder="john@example.com"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background transition-all"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background transition-all"
                        placeholder="Property Inquiry"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background resize-none transition-all"
                        placeholder="Tell us about your property inquiry..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={20} className="animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                          Send Message
                        </>
                      )}
                    </button>

                    {error && (
                      <div className="p-4 bg-red-50 border-2 border-red-500 text-red-700 rounded-lg flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <p className="font-semibold">{error}</p>
                      </div>
                    )}

                    {submitted && (
                      <div className="p-4 bg-accent/10 border-2 border-accent text-accent rounded-lg flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <CheckCircle size={20} className="flex-shrink-0" />
                        <div>
                          <p className="font-semibold">Message Sent!</p>
                          <p className="text-sm opacity-90">We'll get back to you within 24 hours.</p>
                        </div>
                      </div>
                    )}
                  </form>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="bg-gradient-to-br from-secondary/10 to-primary/10 rounded-lg p-8 border-2 border-secondary/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="text-secondary" size={24} />
                    <h3 className="text-xl font-bold text-foreground">Office Hours</h3>
                  </div>
                  <div className="space-y-3 text-muted-foreground">
                    <div className="flex justify-between pb-3 border-b border-border/50">
                      <span className="font-semibold text-foreground">Mon - Fri</span>
                      <span className="font-medium">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between pb-3 border-b border-border/50">
                      <span className="font-semibold text-foreground">Saturday</span>
                      <span className="font-medium">10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold text-foreground">Sunday</span>
                      <span className="font-medium">Closed</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-accent/10 to-muted/10 rounded-lg p-8 border-2 border-accent/20">
                  <h3 className="text-lg font-bold text-foreground mb-4">Response Time</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    We typically respond to all inquiries within 24 hours during business hours. Thank you for your
                    patience!
                  </p>
                </div>

                <div className="bg-card rounded-lg p-8 border border-border">
                  <h3 className="text-lg font-bold text-foreground mb-4">Quick Links</h3>
                  <div className="space-y-2">
                    <a href="/properties" className="text-primary font-medium hover:text-primary/80 block">
                      → Browse Properties
                    </a>
                    <a href="/about" className="text-primary font-medium hover:text-primary/80 block">
                      → About Us
                    </a>
                    <a href="/" className="text-primary font-medium hover:text-primary/80 block">
                      → Home
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16">
              <h2 className="section-title mb-8 text-center">Find Us</h2>
              <div className="bg-card rounded-lg overflow-hidden shadow-md border border-border h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.8653591834413!2d79.10171097414467!3d21.11793338055377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4bf6d6365b233%3A0xbac5e99986dc6423!2sShree%20Taj%20Realtor%20group!5e0!3m2!1sen!2sin!4v1762593228762!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}