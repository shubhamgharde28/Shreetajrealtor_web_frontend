"use client"

import { useEffect, useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

// Import the property database from the property detail page
const propertyDatabase = [
  // Properties from featured-properties.tsx
  {
    id: 1,
    title: "Modern Luxury Flat",
    location: "Downtown District",
    price: "₹45,00,000",
    type: "flat",
    category: "featured",
    beds: 3,
    baths: 2,
    sqft: "1,800",
    images: ["/luxury-modern-apartment-interior.jpg"],
    description:
      "Modern luxury flat in the heart of downtown with premium finishes and city views.",
    fullDescription:
      "This stunning modern luxury flat offers the perfect combination of style and comfort. Located in the heart of downtown, you'll enjoy easy access to restaurants, shopping, and entertainment while coming home to a serene sanctuary.",
    amenities: [],
    features: [],
    agent: {
      name: "Rajesh Kumar",
      role: "Senior Real Estate Consultant",
      phone: "+91 (555) 123-4567",
      email: "rajesh@shreetajrealtor.com",
      image: "/professional-man-headshot.png",
    },
  },
  {
    id: 2,
    title: "Premium Township",
    location: "Suburban Area",
    price: "₹85,00,000",
    type: "township",
    category: "featured",
    beds: 4,
    baths: 3,
    sqft: "2,500",
    images: ["/beautiful-family-villa-exterior.jpg"],
    description: "Premium township property in a serene suburban location with excellent amenities.",
    fullDescription:
      "This premium township property offers the perfect family home with spacious rooms, beautiful landscaping, and access to world-class amenities. Located in a safe and serene suburban area.",
    amenities: [],
    features: [],
    agent: {
      name: "Priya Singh",
      role: "Real Estate Specialist",
      phone: "+91 (555) 234-5678",
      email: "priya@shreetajrealtor.com",
      image: "/professional-woman-headshot.png",
    },
  },
  {
    id: 3,
    title: "Residential Plot",
    location: "Gated Community",
    price: "₹25,00,000",
    type: "layout",
    category: "featured",
    beds: 0,
    baths: 0,
    sqft: "1,500",
    images: ["/residential-plot-land-property.jpg"],
    description: "Prime residential plot in a gated community with excellent connectivity.",
    fullDescription:
      "This prime residential plot offers the perfect opportunity to build your dream home. Located in a prestigious gated community with excellent infrastructure and connectivity to major city centers.",
    amenities: [],
    features: [],
    agent: {
      name: "Arun Patel",
      role: "Property Advisor",
      phone: "+91 (555) 345-6789",
      email: "arun@shreetajrealtor.com",
      image: "/professional-man-headshot.png",
    },
  },
  {
    id: 4,
    title: "Commercial Layout",
    location: "Business District",
    price: "₹50,00,000",
    type: "layout",
    category: "featured",
    beds: 0,
    baths: 2,
    sqft: "2,000",
    images: ["/professional-commercial-office-space.jpg"],
    description: "Prime commercial layout in the heart of the business district.",
    fullDescription:
      "This prime commercial layout offers excellent potential for business ventures. Located in the heart of the business district with high foot traffic and excellent connectivity.",
    amenities: [],
    features: [],
    agent: {
      name: "Neha Sharma",
      role: "Commercial Property Specialist",
      phone: "+91 (555) 456-7890",
      email: "neha@shreetajrealtor.com",
      image: "/professional-woman-headshot.png",
    },
  },
]

export default function TestPropertiesPage() {
  const [testResults, setTestResults] = useState<any[]>([])

  useEffect(() => {
    // Test property lookup
    const tests = [
      { id: "1", expected: true },
      { id: "2", expected: true },
      { id: "3", expected: true },
      { id: "4", expected: true },
      { id: "5", expected: false },
      { id: "101", expected: false },
    ]

    const results = tests.map(test => {
      const propertyIdNum = Number.parseInt(test.id, 10)
      const propertyData = propertyDatabase.find((p) => {
        if (!isNaN(propertyIdNum) && p.id === propertyIdNum) return true
        if (p.id.toString() === test.id) return true
        return false
      })
      
      return {
        id: test.id,
        found: !!propertyData,
        expected: test.expected,
        pass: !!propertyData === test.expected
      }
    })
    
    setTestResults(results)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Property Database Test</h1>
          
          <div className="bg-card rounded-lg p-6 shadow-lg border border-border">
            <h2 className="text-xl font-semibold mb-4">Test Results</h2>
            
            <div className="space-y-4">
              {testResults.map((result, index) => (
                <div 
                  key={index} 
                  className={`p-4 rounded-lg border ${
                    result.pass ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">ID: {result.id}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      result.pass ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {result.pass ? 'PASS' : 'FAIL'}
                    </span>
                  </div>
                  <div className="mt-2 text-sm">
                    <span>Found: {result.found ? 'Yes' : 'No'}</span>
                    <span className="mx-2">|</span>
                    <span>Expected: {result.expected ? 'Yes' : 'No'}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-2">Available Properties</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {propertyDatabase.map(property => (
                  <div key={property.id} className="bg-muted p-4 rounded-lg">
                    <div className="font-medium">ID: {property.id}</div>
                    <div className="text-sm text-muted-foreground">{property.title}</div>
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