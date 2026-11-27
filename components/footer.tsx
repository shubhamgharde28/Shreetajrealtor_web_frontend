"use client"

import Link from "next/link"
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="text-white" style={{ backgroundColor: '#141414' }}>
      <div className="py-16 md:py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 mb-12">
            {/* Brand Section */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-12 h-12 flex-shrink-0">
                  <img 
                    src="/shreetaj-logo.png" 
                    alt="Shreetaj Realtor Logo" 
                    className="w-full h-full object-contain drop-shadow-lg"
                    onError={(e) => {
                      const target = e.currentTarget as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = target.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  <div 
                    className="w-12 h-12 bg-gradient-to-br from-muted to-primary rounded-lg items-center justify-center shadow-lg hidden"
                    style={{ display: 'none' }}
                  >
                    <span className="text-secondary font-black text-xl">S</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-lg">Shree Taj Realtor</h4>
                  <p className="text-xs text-white/60 font-bold tracking-widest">REAL ESTATE EXPERTS</p>
                </div>
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                Your trusted partner in finding the perfect property with professional service, integrity, and
                excellence.
              </p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                  <Twitter size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                  <Instagram size={18} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/"
                    className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-300 font-medium flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/properties"
                    className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-300 font-medium flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Properties
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-300 font-medium flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-300 font-medium flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-bold text-lg mb-6">Services</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-300 font-medium flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Buy Property
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-300 font-medium flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Sell Property
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-300 font-medium flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Rent Property
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white/70 hover:text-white hover:translate-x-1 transition-all duration-300 font-medium flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    Property Management
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-bold text-lg mb-6">Contact</h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href="tel:+918888888888"
                    className="flex items-center gap-3 text-white/70 hover:text-white transition-all duration-300 group"
                  >
                    <Phone size={18} className="flex-shrink-0 group-hover:text-muted transition-colors" />
                    <span className="text-sm font-medium">+91 88888 88888</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@shreetajrealtor.com"
                    className="flex items-center gap-3 text-white/70 hover:text-white transition-all duration-300 group"
                  >
                    <Mail size={18} className="flex-shrink-0 group-hover:text-muted transition-colors" />
                    <span className="text-sm font-medium">info@shreetajrealtor.com</span>
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-white/70">
                    <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                    <span className="text-sm font-medium">FLAT NO.201, Anand Sagar Apartment, Near Siddheshwar Hall, Bajrang Nagar, Rameshwari, Nagpur, Maharashtra 440027</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 mt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-white/60 text-sm font-medium text-center md:text-left">
                © {currentYear} Shree Taj Realtor. All rights reserved. | 
                <Link href="/privacy-policy" className="hover:text-white transition-colors duration-300 ml-1">Privacy Policy</Link> | 
                <Link href="/terms-of-service" className="hover:text-white transition-colors duration-300 ml-1">Terms of Service</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}