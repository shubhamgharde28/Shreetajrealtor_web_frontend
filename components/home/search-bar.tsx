"use client"

import type React from "react"
import { useState } from "react"
import { Search, MapPin, Home } from "lucide-react"

export default function SearchBar() {
  const [filters, setFilters] = useState({
    location: "",
    type: "all",
    priceRange: "all",
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Search filters:", filters)
  }

  return (
    <section id="search-section" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 md:p-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Find Your Perfect Property
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Search through our extensive collection of premium properties with advanced filters
            </p>
          </div>

          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {/* Location Filter */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                  <MapPin size={16} className="text-primary" />
                  Location
                </label>
                <input
                  type="text"
                  placeholder="Enter city or area..."
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white text-gray-900 placeholder-gray-500 transition-all duration-300 hover:border-gray-300"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                  <Home size={16} className="text-primary" />
                  Property Type
                </label>
                <select
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white text-gray-900 transition-all duration-300 hover:border-gray-300 cursor-pointer"
                >
                  <option value="all">All Types</option>
                  <option value="plot">Plots</option>
                  <option value="flat">Flats</option>
                  <option value="layout">Layouts</option>
                  <option value="township">Township</option>
                </select>
              </div>

              {/* Price Range Filter */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                  <span className="text-primary font-bold text-lg">₹</span>
                  Price Range
                </label>
                <select
                  value={filters.priceRange}
                  onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white text-gray-900 transition-all duration-300 hover:border-gray-300 cursor-pointer"
                >
                  <option value="all">All Prices</option>
                  <option value="0-50">Under ₹50L</option>
                  <option value="50-100">₹50L - ₹1Cr</option>
                  <option value="100-500">₹1Cr - ₹5Cr</option>
                  <option value="500+">₹5Cr+</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <Search size={20} />
                  <span className="font-semibold">Search Properties</span>
                </button>
              </div>
            </div>

            {/* Quick Filter Tags */}
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                type="button"
                className="px-6 py-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all duration-300 text-sm font-semibold border border-primary/20"
              >
                Recently Added
              </button>
              <button
                type="button"
                className="px-6 py-2 rounded-full bg-accent/10 text-accent hover:bg-accent hover:text-white transition-all duration-300 text-sm font-semibold border border-accent/20"
              >
                Best Deals
              </button>
              <button
                type="button"
                className="px-6 py-2 rounded-full bg-secondary/10 text-secondary hover:bg-secondary hover:text-white transition-all duration-300 text-sm font-semibold border border-secondary/20"
              >
                Premium Properties
              </button>
              <button
                type="button"
                className="px-6 py-2 rounded-full bg-muted/10 text-muted-foreground hover:bg-muted hover:text-white transition-all duration-300 text-sm font-semibold border border-muted/20"
              >
                Ready to Move
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
