"use client"

import Link from "next/link"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function DebugPropertiesPage() {
  const testProperties = [
    { id: 1, title: "Modern Luxury Flat" },
    { id: 2, title: "Premium Township" },
    { id: 3, title: "Residential Plot" },
    { id: 4, title: "Commercial Layout" },
    { id: 101, title: "Signature Penthouse" },
    { id: 102, title: "Skyline Apartments" },
    { id: 201, title: "Elegant Duplex Villa" },
    { id: 301, title: "Grand Township Plot" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Debug Property Links</h1>
          
          <div className="bg-card rounded-lg p-6 shadow-lg border border-border">
            <h2 className="text-xl font-semibold mb-4">Test Property Links</h2>
            <p className="text-muted-foreground mb-6">
              Click on any link below to test if the property detail page works correctly
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {testProperties.map(property => (
                <div key={property.id} className="bg-muted p-4 rounded-lg flex justify-between items-center">
                  <div>
                    <div className="font-medium">ID: {property.id}</div>
                    <div className="text-sm text-muted-foreground">{property.title}</div>
                  </div>
                  <Link 
                    href={`/properties/${property.id}`} 
                    className="btn-primary px-4 py-2 text-sm"
                  >
                    View
                  </Link>
                </div>
              ))}
            </div>
            
            <div className="mt-8 pt-6 border-t border-border">
              <h3 className="text-lg font-semibold mb-4">Direct Links for Testing</h3>
              <div className="space-y-2">
                <p>
                  <Link href="/properties/1" className="text-primary hover:underline">
                    /properties/1
                  </Link>
                </p>
                <p>
                  <Link href="/properties/2" className="text-primary hover:underline">
                    /properties/2
                  </Link>
                </p>
                <p>
                  <Link href="/properties/101" className="text-primary hover:underline">
                    /properties/101
                  </Link>
                </p>
                <p>
                  <Link href="/properties/201" className="text-primary hover:underline">
                    /properties/201
                  </Link>
                </p>
                <p>
                  <Link href="/properties/301" className="text-primary hover:underline">
                    /properties/301
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}