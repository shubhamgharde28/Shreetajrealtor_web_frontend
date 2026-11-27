"use client"

import Link from "next/link"
import { Eye } from "lucide-react"

interface PropertyCardProps {
  property: {
    id: number
    title: string
    location: string
    price: string | number
    image: string
    badge: string
    type?: string
    bedrooms: number
    bathrooms: number
  }
}

export default function PropertyCard({ property }: PropertyCardProps) {
  // Ensure the ID is properly formatted as a string
  const propertyId = property.id.toString();
  const numericPrice =
    typeof property.price === "number"
      ? property.price
      : /^\d+(\.\d+)?$/.test(property.price)
        ? Number(property.price)
        : null
  const formattedPrice =
    numericPrice === null
      ? property.price
      : numericPrice >= 10000000
        ? `₹${(numericPrice / 10000000).toFixed(2)} Cr`
        : numericPrice >= 100000
          ? `₹${(numericPrice / 100000).toFixed(2)} L`
          : `₹${numericPrice.toLocaleString("en-IN")}`

  const getBadgeColor = () => {
    if (property.badge === "For Sale") return "bg-primary"
    return "bg-accent"
  }

  const getTypeColor = () => {
    switch (property.type) {
      case "plot":
        return "bg-secondary/20 text-secondary"
      case "flat":
        return "bg-primary/20 text-primary"
      case "layout":
        return "bg-muted/30 text-muted-foreground"
      case "township":
        return "bg-accent/20 text-accent"
      default:
        return "bg-gray-200 text-gray-800"
    }
  }

  return (
    <div className="property-card group cursor-pointer h-full overflow-hidden relative rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500">
      <div className="relative h-96 md:h-[450px] overflow-hidden bg-muted">
        <img
          src={property.image || "/placeholder.svg"}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="eager"
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement
            target.src = "/placeholder.svg"
          }}
        />

        {/* Hover dark overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500"></div>

        {/* Bottom gradient overlay with text */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent pt-20 pb-6 px-5 md:px-6">
          <div className="transform transition-all duration-300">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 line-clamp-2 leading-tight">{property.title}</h3>
            <p className="text-sm md:text-base text-white/90 mb-3 flex items-center gap-1.5">
              <span>📍</span> {property.location}
            </p>
            <p className="text-2xl md:text-3xl font-black text-white mb-4">{formattedPrice}</p>

            {/* Action button - Always visible with red color */}
            <div className="flex gap-2">
              <Link
                href={`/properties/${propertyId}`}
                className="w-full bg-primary text-primary-foreground px-4 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all duration-300 shadow-lg text-sm text-center flex items-center justify-center gap-2"
              >
                <Eye size={16} />
                View Details
              </Link>
            </div>
          </div>
        </div>

        {/* Badges */}
        <span
          className={`absolute top-5 right-5 ${getBadgeColor()} text-white px-4 py-2 rounded-full text-xs md:text-sm font-bold shadow-xl z-10`}
        >
          {property.badge}
        </span>

        {property.type && (
          <span
            className={`absolute top-5 left-5 ${getTypeColor()} px-4 py-2 rounded-full text-xs font-bold capitalize shadow-lg backdrop-blur-sm`}
          >
            {property.type}
          </span>
        )}
      </div>
    </div>
  )
}
