import Link from "next/link"
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react"

export default function ContactCTA() {
  return (
    <section className="py-24 px-4 bg-gradient-to-br from-gray-900 to-gray-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url('/luxury-penthouse-skyline-view.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-800/90" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -mr-48 -mt-48 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full -ml-48 -mb-48 blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
            🚀 GET STARTED TODAY
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Find Your
            <br />
            <span className="text-primary">Dream Property?</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Join thousands of satisfied clients who found their perfect property with our expert guidance. 
            Let's make your real estate dreams a reality.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="group bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 hover:border-primary/30 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:from-primary/30 group-hover:to-primary/20 transition-all">
              <Phone size={32} className="text-primary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Call Us</h3>
            <p className="text-gray-400 mb-4">Speak with our experts</p>
            <a 
              href="tel:+918888888888" 
              className="text-primary hover:text-primary/80 transition-colors font-semibold text-lg"
            >
              +91 88888 88888
            </a>
          </div>

          <div className="group bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 hover:border-primary/30 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-green-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:from-green-500/30 group-hover:to-green-500/20 transition-all">
              <Mail size={32} className="text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
            <p className="text-gray-400 mb-4">Get detailed information</p>
            <a 
              href="mailto:info@shreetajrealtor.com"
              className="text-green-400 hover:text-green-300 transition-colors font-semibold"
            >
              info@shreetajrealtor.com
            </a>
          </div>

          <div className="group bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 hover:border-primary/30 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:from-blue-500/30 group-hover:to-blue-500/20 transition-all">
              <MapPin size={32} className="text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Visit Us</h3>
            <p className="text-gray-400 mb-4">Our office location</p>
            <p className="text-blue-400 font-semibold">
              Business District, Mumbai
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link
            href="/contact"
            className="bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-xl font-bold text-xl transition-all hover:shadow-2xl inline-flex items-center gap-3 group transform hover:-translate-y-1"
          >
            Schedule Consultation
            <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/properties"
            className="border-2 border-white/20 text-white hover:bg-white hover:text-gray-900 px-10 py-4 rounded-xl font-bold text-xl transition-all inline-flex items-center gap-3 backdrop-blur-sm"
          >
            Browse Properties
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-8">Trusted by 500+ clients • 25+ years experience • 50+ awards</p>
          <div className="flex justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold text-white">1000+</div>
            <div className="w-px h-6 bg-white/20" />
            <div className="text-sm text-gray-400">Properties Sold</div>
            <div className="w-px h-6 bg-white/20" />
            <div className="text-2xl font-bold text-white">98%</div>
            <div className="w-px h-6 bg-white/20" />
            <div className="text-sm text-gray-400">Client Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  )
}