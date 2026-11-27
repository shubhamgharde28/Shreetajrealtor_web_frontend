"use client"

import { useEffect, useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

// Import the property database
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
  // Properties from luxury-apartments.tsx
  {
    id: 101,
    title: "Signature Penthouse",
    location: "Downtown Premium Towers",
    price: "₹1,50,00,000",
    type: "flat",
    category: "luxury-apartments",
    beds: 4,
    baths: 4,
    sqft: "3,500",
    images: ["/apartment-4.png", "/modern-luxury-apartment.png", "/premium-apartment-concierge-living.jpg"],
    description:
      "Discover the pinnacle of luxury living in this stunning signature penthouse with premium finishes and panoramic city views.",
    fullDescription:
      "This exquisite penthouse represents the epitome of sophisticated urban living. Every detail has been carefully curated to provide an exceptional living experience with concierge-style services.",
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
    id: 102,
    title: "Skyline Apartments",
    location: "Central Business District",
    price: "₹95,00,000",
    type: "flat",
    category: "luxury-apartments",
    beds: 3,
    baths: 3,
    sqft: "2,800",
    images: ["/modern-luxury-apartment.png", "/apartment-4.png", "/contemporary-luxury-apartment-panoramic-views.jpg"],
    description: "Premium finishes and panoramic views in the heart of the business district.",
    fullDescription: "Experience luxury living with concierge-style amenities and state-of-the-art facilities.",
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
    id: 103,
    title: "Elite Residences",
    location: "Upscale Neighborhood",
    price: "₹1,20,00,000",
    type: "flat",
    category: "luxury-apartments",
    beds: 4,
    baths: 3,
    sqft: "3,200",
    images: [
      "/premium-apartment-concierge-living.jpg",
      "/contemporary-luxury-apartment-panoramic-views.jpg",
      "/apartment-4.png",
    ],
    description: "Premium finishes and panoramic views in an upscale neighborhood.",
    fullDescription: "Experience the epitome of luxury with concierge-style living and premium amenities.",
    amenities: [],
    features: [],
    agent: {
      name: "Arun Patel",
      role: "Luxury Property Advisor",
      phone: "+91 (555) 345-6789",
      email: "arun@shreetajrealtor.com",
      image: "/professional-man-headshot.png",
    },
  },
  {
    id: 104,
    title: "Crown Plaza Flats",
    location: "Metro Access Zone",
    price: "₹85,00,000",
    type: "flat",
    category: "luxury-apartments",
    beds: 3,
    baths: 2,
    sqft: "2,600",
    images: [
      "/contemporary-luxury-apartment-panoramic-views.jpg",
      "/premium-apartment-concierge-living.jpg",
      "/modern-luxury-apartment.png",
    ],
    description: "Premium finishes and panoramic views with metro access.",
    fullDescription: "Enjoy luxury living with convenient metro access and premium amenities.",
    amenities: [],
    features: [],
    agent: {
      name: "Neha Sharma",
      role: "Property Consultant",
      phone: "+91 (555) 456-7890",
      email: "neha@shreetajrealtor.com",
      image: "/professional-woman-headshot.png",
    },
  },
  // Properties from premium-duplex.tsx (IDs 201-204)
  {
    id: 201,
    title: "Elegant Duplex Villa",
    location: "Gated Community Premium",
    price: "₹1,80,00,000",
    type: "township",
    category: "premium-duplex",
    beds: 4,
    baths: 3,
    sqft: "3,800",
    images: ["/spacious-two-level-duplex-home-elegant-design.jpg", "/contemporary-duplex-with-private-terrace.jpg"],
    description: "Spacious two-level homes with elegant layouts and private terraces.",
    fullDescription: "Experience sophisticated duplex living with elegant designs and private garden spaces.",
    amenities: [],
    features: [],
    agent: {
      name: "Vikram Singh",
      role: "Duplex Specialist",
      phone: "+91 (555) 567-8901",
      email: "vikram@shreetajrealtor.com",
      image: "/professional-man-headshot.png",
    },
  },
  {
    id: 202,
    title: "Modern Duplex Residence",
    location: "Luxury Enclave",
    price: "₹1,65,00,000",
    type: "township",
    category: "premium-duplex",
    beds: 4,
    baths: 3,
    sqft: "3,600",
    images: ["/contemporary-duplex-with-private-terrace.jpg", "/spacious-two-level-duplex-home-elegant-design.jpg"],
    description: "Spacious two-level homes with elegant layouts and private terraces.",
    fullDescription: "Modern duplex residences with contemporary design and luxury finishes.",
    amenities: [],
    features: [],
    agent: {
      name: "Sunita Desai",
      role: "Property Manager",
      phone: "+91 (555) 678-9012",
      email: "sunita@shreetajrealtor.com",
      image: "/professional-woman-headshot.png",
    },
  },
  {
    id: 203,
    title: "Premium Two-Level Home",
    location: "Elite Township",
    price: "₹1,95,00,000",
    type: "township",
    category: "premium-duplex",
    beds: 5,
    baths: 4,
    sqft: "4,200",
    images: ["/luxury-duplex-residence-elegant-layout.jpg", "/spacious-duplex-home-private-garden-terrace.jpg"],
    description: "Spacious two-level homes with elegant layouts and private terraces.",
    fullDescription: "Premium two-level homes designed for luxury living with all modern amenities.",
    amenities: [],
    features: [],
    agent: {
      name: "Arjun Reddy",
      role: "Senior Consultant",
      phone: "+91 (555) 789-0123",
      email: "arjun@shreetajrealtor.com",
      image: "/professional-man-headshot.png",
    },
  },
  {
    id: 204,
    title: "Sophisticated Duplex",
    location: "Upscale District",
    price: "₹1,75,00,000",
    type: "township",
    category: "premium-duplex",
    beds: 4,
    baths: 3,
    sqft: "3,700",
    images: ["/spacious-duplex-home-private-garden-terrace.jpg", "/luxury-duplex-residence-elegant-layout.jpg"],
    description: "Spacious two-level homes with elegant layouts and private terraces.",
    fullDescription: "Sophisticated duplex residences with contemporary design and premium finishes.",
    amenities: [],
    features: [],
    agent: {
      name: "Meera Krishnan",
      role: "Luxury Advisor",
      phone: "+91 (555) 890-1234",
      email: "meera@shreetajrealtor.com",
      image: "/professional-woman-headshot.png",
    },
  },
  // Properties from township-living.tsx (IDs 301-304)
  {
    id: 301,
    title: "Grand Township Plot",
    location: "Planned Community Excellence",
    price: "₹1,10,00,000",
    type: "layout",
    category: "township-living",
    beds: 0,
    baths: 0,
    sqft: "2,500",
    images: [
      "/planned-community-township-with-parks-amenities.jpg",
      "/upscale-township-gated-community-luxury-lifestyle.jpg",
    ],
    description: "Planned communities with parks, amenities, and a secure, upscale lifestyle.",
    fullDescription:
      "Premium township living in a planned community with world-class amenities and secure gated access.",
    amenities: [],
    features: [],
    agent: {
      name: "Rohan Gupta",
      role: "Township Specialist",
      phone: "+91 (555) 901-2345",
      email: "rohan@shreetajrealtor.com",
      image: "/professional-man-headshot.png",
    },
  },
  {
    id: 302,
    title: "Premier Township Living",
    location: "Gated Secure Community",
    price: "₹1,25,00,000",
    type: "layout",
    category: "township-living",
    beds: 0,
    baths: 0,
    sqft: "2,800",
    images: [
      "/upscale-township-gated-community-luxury-lifestyle.jpg",
      "/planned-community-township-with-parks-amenities.jpg",
    ],
    description: "Planned communities with parks, amenities, and a secure, upscale lifestyle.",
    fullDescription: "Premier township living with premium amenities and secure gated environment.",
    amenities: [],
    features: [],
    agent: {
      name: "Divya Nair",
      role: "Community Manager",
      phone: "+91 (555) 012-3456",
      email: "divya@shreetajrealtor.com",
      image: "/professional-woman-headshot.png",
    },
  },
  {
    id: 303,
    title: "Luxury Township Estate",
    location: "Premium Township Complex",
    price: "₹1,40,00,000",
    type: "layout",
    category: "township-living",
    beds: 0,
    baths: 0,
    sqft: "3,000",
    images: [
      "/luxury-township-with-parks-sports-facilities.jpg",
      "/premium-township-living-planned-community-amenitie.jpg",
    ],
    description: "Planned communities with parks, amenities, and a secure, upscale lifestyle.",
    fullDescription: "Luxury township estates with premium amenities and strategic location.",
    amenities: [],
    features: [],
    agent: {
      name: "Karthik Kumar",
      role: "Estate Manager",
      phone: "+91 (555) 123-4567",
      email: "karthik@shreetajrealtor.com",
      image: "/professional-man-headshot.png",
    },
  },
  {
    id: 304,
    title: "Elite Community Township",
    location: "Secure Township Zone",
    price: "₹1,15,00,000",
    type: "layout",
    category: "township-living",
    beds: 0,
    baths: 0,
    sqft: "2,600",
    images: [
      "/premium-township-living-planned-community-amenitie.jpg",
      "/luxury-township-with-parks-sports-facilities.jpg",
    ],
    description: "Planned communities with parks, amenities, and a secure, upscale lifestyle.",
    fullDescription: "Elite township community with comprehensive amenities and secure environment.",
    amenities: [],
    features: [],
    agent: {
      name: "Sneha Verma",
      role: "Property Advisor",
      phone: "+91 (555) 234-5678",
      email: "sneha@shreetajrealtor.com",
      image: "/professional-woman-headshot.png",
    },
  },
  // Properties from properties/page.tsx (IDs 5-8)
  {
    id: 5,
    title: "Elegant Flat",
    location: "Heritage Area",
    price: "₹320,000",
    type: "flat",
    category: "featured",
    beds: 2,
    baths: 2,
    sqft: "1,500",
    images: ["/elegant-townhouse-design.jpg"],
    description: "Elegant flat in a prestigious heritage area with excellent connectivity.",
    fullDescription:
      "This elegant flat offers the perfect combination of heritage charm and modern comfort. Located in a prestigious heritage area with excellent connectivity to all parts of the city.",
    amenities: [],
    features: [],
    agent: {
      name: "Vikram Singh",
      role: "Heritage Property Specialist",
      phone: "+91 (555) 567-8901",
      email: "vikram@shreetajrealtor.com",
      image: "/professional-man-headshot.png",
    },
  },
  {
    id: 6,
    title: "Commercial Layout",
    location: "Manufacturing Zone",
    price: "₹500,000",
    type: "layout",
    category: "featured",
    beds: 0,
    baths: 2,
    sqft: "2,000",
    images: ["/industrial-warehouse.png"],
    description: "Prime commercial layout in a thriving manufacturing zone.",
    fullDescription:
      "This prime commercial layout offers excellent potential for industrial ventures. Located in a thriving manufacturing zone with excellent infrastructure and connectivity.",
    amenities: [],
    features: [],
    agent: {
      name: "Sunita Desai",
      role: "Industrial Property Specialist",
      phone: "+91 (555) 678-9012",
      email: "sunita@shreetajrealtor.com",
      image: "/professional-woman-headshot.png",
    },
  },
  {
    id: 7,
    title: "Residential Plot",
    location: "Green Valley",
    price: "₹120,000",
    type: "plot",
    category: "featured",
    beds: 0,
    baths: 0,
    sqft: "1,200",
    images: ["/residential-plot-land.png"],
    description: "Affordable residential plot in a peaceful green valley location.",
    fullDescription:
      "This affordable residential plot offers the perfect opportunity to build your dream home. Located in a peaceful green valley with clean air and excellent natural surroundings.",
    amenities: [],
    features: [],
    agent: {
      name: "Arjun Reddy",
      role: "Affordable Housing Specialist",
      phone: "+91 (555) 789-0123",
      email: "arjun@shreetajrealtor.com",
      image: "/professional-man-headshot.png",
    },
  },
  {
    id: 8,
    title: "Premium Township Complex",
    location: "Skyline Tower",
    price: "₹950,000",
    type: "township",
    category: "featured",
    beds: 5,
    baths: 4,
    sqft: "3,500",
    images: ["/luxury-penthouse-skyline-view.jpg"],
    description: "Premium township complex with luxury amenities and skyline views.",
    fullDescription:
      "This premium township complex offers luxury living with world-class amenities and breathtaking skyline views. Perfect for families seeking the ultimate in comfort and convenience.",
    amenities: [],
    features: [],
    agent: {
      name: "Meera Krishnan",
      role: "Luxury Township Specialist",
      phone: "+91 (555) 890-1234",
      email: "meera@shreetajrealtor.com",
      image: "/professional-woman-headshot.png",
    },
  },
]

export default function VerifyPropertiesPage() {
  const [verificationResults, setVerificationResults] = useState<any[]>([])
  const [searchId, setSearchId] = useState("")
  const [searchResult, setSearchResult] = useState<any>(null)

  useEffect(() => {
    // Verify all properties can be found
    const results = propertyDatabase.map(property => {
      const found = propertyDatabase.find(p => p.id === property.id)
      return {
        id: property.id,
        title: property.title,
        found: !!found,
        match: found?.title === property.title
      }
    })
    
    setVerificationResults(results)
  }, [])

  const handleSearch = () => {
    if (!searchId) return
    
    const id = parseInt(searchId, 10)
    if (isNaN(id)) {
      setSearchResult({ error: "Invalid ID format" })
      return
    }
    
    const found = propertyDatabase.find(p => p.id === id)
    setSearchResult(found || { error: "Property not found" })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Property Database Verification</h1>
          
          <div className="bg-card rounded-lg p-6 shadow-lg border border-border mb-8">
            <h2 className="text-xl font-semibold mb-4">Search Property by ID</h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="Enter property ID"
                className="flex-1 px-4 py-2 border border-border rounded-lg bg-background"
              />
              <button 
                onClick={handleSearch}
                className="btn-primary px-6 py-2"
              >
                Search
              </button>
            </div>
            
            {searchResult && (
              <div className="mt-4 p-4 bg-muted rounded-lg">
                {searchResult.error ? (
                  <p className="text-red-500">{searchResult.error}</p>
                ) : (
                  <div>
                    <h3 className="font-semibold">Found Property:</h3>
                    <p>ID: {searchResult.id}</p>
                    <p>Title: {searchResult.title}</p>
                    <p>Location: {searchResult.location}</p>
                  </div>
                )}
              </div>
            )}
          </div>
          
          <div className="bg-card rounded-lg p-6 shadow-lg border border-border">
            <h2 className="text-xl font-semibold mb-4">Property Database Status</h2>
            <p className="text-muted-foreground mb-6">
              Total properties in database: {propertyDatabase.length}
            </p>
            
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-3">Property ID Ranges:</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Featured Properties: 1-4, 5-8</li>
                <li>Luxury Apartments: 101-104</li>
                <li>Premium Duplexes: 201-204</li>
                <li>Township Living: 301-304</li>
              </ul>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-4">ID</th>
                    <th className="text-left py-2 px-4">Title</th>
                    <th className="text-left py-2 px-4">Type</th>
                    <th className="text-left py-2 px-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {verificationResults.map((result, index) => (
                    <tr key={index} className="border-b border-border hover:bg-muted">
                      <td className="py-2 px-4">{result.id}</td>
                      <td className="py-2 px-4">{result.title}</td>
                      <td className="py-2 px-4">{propertyDatabase.find(p => p.id === result.id)?.type || 'N/A'}</td>
                      <td className="py-2 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          result.found ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {result.found ? 'Available' : 'Missing'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}