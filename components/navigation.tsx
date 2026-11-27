"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18 py-2">
          {/* Logo */}
          <Link href="/" className="flex items-center group flex-shrink-0 relative py-2">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 transform transition-all duration-300 group-hover:scale-105">
              <img 
                src="/shreetaj-logo.png" 
                alt="Shreetaj Realtor Logo" 
                className="w-full h-full object-contain drop-shadow-lg"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  target.style.display = 'none';
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.classList.remove('hidden');
                }}
              />
              {/* Fallback logo */}
              <div className="hidden absolute inset-0 bg-gradient-to-br from-red-500 via-orange-500 to-red-600 rounded-xl shadow-lg">
                <div className="flex items-center justify-center h-full">
                  <span className="text-white font-black text-base sm:text-xl md:text-2xl">TAJ</span>
                </div>
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            </div>
            {/* Brand text next to logo */}
            <div className="ml-3 flex flex-col justify-center group">
              <span className="text-sm sm:text-base md:text-lg font-extrabold tracking-tight uppercase text-gray-800 transition-transform duration-200 group-hover:scale-105">
                Shree Taj Realtor
              </span>
              <span className="text-[8px] sm:text-[9px] md:text-[10px] font-bold tracking-widest text-gray-500 uppercase">
                Real Estate Experts
              </span>
            </div>
          </Link>

          {/* Right Side Navigation Links - Desktop */}
          <div className="hidden md:flex gap-2 lg:gap-3 items-center">
            <Link 
              href="/" 
              className="text-sm lg:text-base font-semibold px-4 lg:px-5 py-2 rounded-lg text-gray-700 hover:text-primary hover:bg-gray-50 transition-all duration-300"
            >
              Home
            </Link>
            <Link 
              href="/properties" 
              className="text-sm lg:text-base font-semibold px-4 lg:px-5 py-2 rounded-lg text-gray-700 hover:text-primary hover:bg-gray-50 transition-all duration-300"
            >
              Properties
            </Link>
            <Link 
              href="/townships" 
              className="text-sm lg:text-base font-semibold px-4 lg:px-5 py-2 rounded-lg text-gray-700 hover:text-primary hover:bg-gray-50 transition-all duration-300"
            >
              Townships
            </Link>
            <Link 
              href="/about" 
              className="text-sm lg:text-base font-semibold px-4 lg:px-5 py-2 rounded-lg text-gray-700 hover:text-primary hover:bg-gray-50 transition-all duration-300"
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className="text-sm lg:text-base font-semibold px-4 lg:px-5 py-2 rounded-lg text-gray-700 hover:text-primary hover:bg-gray-50 transition-all duration-300"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-xl transition-all duration-300 group"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X size={24} className="text-gray-700 group-hover:text-primary transition-colors" />
            ) : (
              <Menu size={24} className="text-gray-700 group-hover:text-primary transition-colors" />
            )}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-6 flex flex-col gap-2 border-t border-gray-200 pt-4 bg-white animate-in fade-in slide-in-from-top-2 duration-300">
            <Link
              href="/"
              className="block px-4 py-3 rounded-xl hover:bg-gray-100 transition-all duration-200 text-base font-semibold text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/properties"
              className="block px-4 py-3 rounded-xl hover:bg-gray-100 transition-all duration-200 text-base font-semibold text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              Properties
            </Link>
            <Link
              href="/townships"
              className="block px-4 py-3 rounded-xl hover:bg-gray-100 transition-all duration-200 text-base font-semibold text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              Townships
            </Link>
            <Link
              href="/about"
              className="block px-4 py-3 rounded-xl hover:bg-gray-100 transition-all duration-200 text-base font-semibold text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block px-4 py-3 rounded-xl hover:bg-gray-100 transition-all duration-200 text-base font-semibold text-gray-700 hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}