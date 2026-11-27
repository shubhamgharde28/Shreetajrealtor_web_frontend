"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Award, Users, Home, TrendingUp, Heart, Zap } from "lucide-react"

const highlights = [
  {
    icon: Award,
    title: "Industry Expertise",
    description: "25+ years of excellence in real estate services and property management.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Dedicated professionals committed to finding you the perfect property.",
  },
  {
    icon: Home,
    title: "Trusted Partner",
    description: "Thousands of satisfied clients who found their dream homes with us.",
  },
  {
    icon: TrendingUp,
    title: "Market Leaders",
    description: "Industry-leading insights and market knowledge for better decisions.",
  },
  {
    icon: Heart,
    title: "Client Focused",
    description: "Your satisfaction and success is our top priority always.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "Cutting-edge technology and tools for seamless property transactions.",
  },
]

const employees = [
  { id: 1, name: "Rajesh Kumar", role: "Senior Consultant", image: "/professional-headshot-businessman.jpg" },
  { id: 2, name: "Priya Sharma", role: "Property Manager", image: "/professional-woman-headshot.png" },
  { id: 3, name: "Amit Patel", role: "Sales Executive", image: "/professional-headshot-businessman.jpg" },
  { id: 4, name: "Neha Singh", role: "Marketing Lead", image: "/professional-woman-headshot.png" },
  { id: 5, name: "Vikram Mehta", role: "Legal Advisor", image: "/professional-headshot-businessman.jpg" },
  { id: 6, name: "Anjali Desai", role: "HR Manager", image: "/professional-woman-headshot.png" },
  { id: 7, name: "Rohan Gupta", role: "Finance Head", image: "/professional-headshot-businessman.jpg" },
  { id: 8, name: "Divya Nair", role: "Client Relations", image: "/professional-woman-headshot.png" },
  { id: 9, name: "Suresh Kumar", role: "Operations", image: "/professional-headshot-businessman.jpg" },
  { id: 10, name: "Shreya Verma", role: "Design Lead", image: "/professional-woman-headshot.png" },
  { id: 11, name: "Arjun Singh", role: "Business Dev", image: "/professional-headshot-businessman.jpg" },
  { id: 12, name: "Sneha Rao", role: "Senior Executive", image: "/professional-woman-headshot.png" },
]

// Hero images for carousel
const heroImages = [
  "/beautiful-family-villa-exterior.jpg",
  "/luxury-modern-apartment-interior.jpg",
  "/professional-real-estate-office-team.jpg",
  "/luxury-penthouse-skyline-view.jpg",
  "/elegant-townhouse-design.jpg"
]

export default function AboutPage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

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
            <div className="max-w-5xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-black mb-4 text-white drop-shadow-2xl" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.6)'}}>About Shreetaj Realtor</h1>
              <p className="text-lg md:text-xl text-white max-w-2xl mx-auto drop-shadow-lg" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.8)'}}>
                Your trusted partner in real estate excellence and property solutions for over 25 years.
              </p>
            </div>
          </div>
        </div>

        <div className="py-12 md:py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-20">
              <div>
                <h2 className="section-title mb-6">Our Story</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed text-lg">
                  Founded with a vision to revolutionize the real estate industry, Shreetaj Realtor has been committed
                  to connecting people with their perfect properties for over two decades.
                </p>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Our team combines local market expertise with innovative technology to provide you with the best real
                  estate solutions. We believe in transparency, integrity, and putting our clients first.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Whether you're buying, selling, or renting, Shreetaj Realtor is here to guide you through every step
                  of your real estate journey with expertise and dedication.
                </p>
              </div>
              <div className="relative">
                <img
                  src="/professional-real-estate-office-team.jpg"
                  alt="About us"
                  className="rounded-lg shadow-2xl hover:shadow-3xl transition-shadow border-4 border-primary/20"
                />
                <div className="absolute -bottom-4 -right-4 bg-primary text-white p-6 rounded-lg shadow-lg">
                  <p className="text-3xl font-black">25+</p>
                  <p className="text-sm font-semibold">Years Experience</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-20">
              <div className="bg-gradient-to-br from-primary/15 to-primary/5 rounded-lg p-8 border-l-4 border-primary hover:shadow-lg transition-all">
                <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
                <p className="text-foreground leading-relaxed">
                  To provide exceptional real estate services that exceed our clients' expectations and help them
                  achieve their property dreams with confidence, transparency, and expertise.
                </p>
              </div>
              <div className="bg-gradient-to-br from-accent/15 to-accent/5 rounded-lg p-8 border-l-4 border-accent hover:shadow-lg transition-all">
                <h3 className="text-2xl font-bold text-accent mb-4">Our Vision</h3>
                <p className="text-foreground leading-relaxed">
                  To be the most trusted and innovative real estate company, known for our integrity, market knowledge,
                  and commitment to creating meaningful connections between people and properties.
                </p>
              </div>
            </div>

            <h2 className="section-title mb-12 text-center">Why Choose Us</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-20">
              {highlights.map((highlight, index) => {
                const Icon = highlight.icon
                return (
                  <div
                    key={index}
                    className="bg-card rounded-lg p-8 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all border border-border group"
                  >
                    <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-all">
                      <Icon className="text-primary" size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {highlight.title}
                    </h3>
                    <p className="text-muted-foreground">{highlight.description}</p>
                  </div>
                )
              })}
            </div>

            <div className="mb-20">
              <h2 className="section-title mb-12 text-center">Our Leadership</h2>
              <div className="bg-gradient-to-br from-secondary/10 to-primary/10 rounded-lg p-8 md:p-16 border-2 border-primary/30">
                <div className="flex flex-col md:flex-row gap-12 items-stretch">
                  <div className="w-full md:w-1/2 flex-shrink-0">
                    <div className="relative h-full min-h-[500px] md:min-h-[600px]">
                      <div className="absolute -inset-2 bg-gradient-to-br from-primary to-secondary rounded-lg blur-lg opacity-50"></div>
                      <img
                        src="/professional-man-headshot.png"
                        alt="Rajesh Kumar - Director"
                        srcSet="/professional-man-headshot.png 1x"
                        className="w-full h-full object-cover rounded-lg shadow-2xl border-4 border-white relative"
                      />
                    </div>
                  </div>
                  <div className="w-full md:w-1/2 flex flex-col justify-center">
                    <h3 className="text-3xl md:text-4xl font-black text-foreground mb-2">Rajesh Kumar</h3>
                    <p className="text-xl md:text-2xl text-primary font-bold mb-6">Founder & Director</p>
                    <p className="text-base md:text-lg text-muted-foreground mb-6 leading-relaxed">
                      With over 25 years of experience in the real estate industry, Rajesh Kumar has built Shreetaj
                      Realtor into one of the most trusted names in property solutions. His visionary leadership and
                      unwavering commitment to excellence have transformed the way people buy, sell, and invest in
                      properties.
                    </p>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      A visionary entrepreneur, Rajesh is dedicated to innovation, customer satisfaction, and
                      sustainable business practices. His strategic approach has helped thousands of families and
                      businesses find their perfect properties and achieve their real estate goals.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="section-title mb-12 text-center">Our Team</h2>
              <p className="section-subtitle mb-12">Meet the talented professionals behind Shreetaj Realtor</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {employees.map((employee) => (
                  <div
                    key={employee.id}
                    className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition-all border border-border group"
                  >
                    <div className="relative h-72 md:h-80 overflow-hidden bg-muted">
                      <img
                        src={employee.image || "/placeholder.svg"}
                        alt={employee.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="p-6 bg-white">
                      <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                        {employee.name}
                      </h3>
                      <p className="text-sm text-accent font-semibold mt-1">{employee.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}