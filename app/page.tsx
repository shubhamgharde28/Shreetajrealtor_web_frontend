import Navigation from "@/components/navigation"
import Hero from "@/components/home/hero"
import FeaturedProperties from "@/components/home/featured-properties"
import ServicesShowcase from "@/components/home/services-showcase"
import PremiumBanner from "@/components/home/premium-banner"
import LuxuryProperties from "@/components/home/luxury-properties"
import LuxuryApartments from "@/components/home/luxury-apartments"
import PremiumDuplex from "@/components/home/premium-duplex"
import TownshipLiving from "@/components/home/township-living"
import InvestmentGuide from "@/components/home/investment-guide"
import Testimonials from "@/components/home/testimonials"
import ContactCTA from "@/components/home/contact-cta"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <FeaturedProperties />
      <ServicesShowcase />
      
      {/* Premium Banner - Residential Focus */}
      <PremiumBanner
        subtitle="Residential Living"
        title="Your Dream Home Awaits"
        description="Discover spacious and luxurious residences designed for modern living. From cozy apartments to sprawling villas, find the perfect home for your family."
        buttonText="Explore Homes"
        buttonLink="/properties?type=flat"
        imageSrc="/luxury-modern-apartment-interior.jpg"
        imageAlt="Modern residential home"
      />

      <LuxuryProperties />

      {/* Premium Banner - Commercial Focus */}
      <PremiumBanner
        subtitle="Investment Opportunities"
        title="Smart Commercial Real Estate"
        description="Maximize your investment potential with our curated commercial properties. Strategic locations and strong ROI potential for savvy investors."
        buttonText="View Commercial"
        buttonLink="/properties?type=layout"
        imageSrc="/professional-commercial-office-space.jpg"
        imageAlt="Modern commercial space"
        reverse={true}
        backgroundColor="from-accent/10 to-muted/10"
      />

      <LuxuryApartments />

      {/* Premium Banner - Luxury Apartments */}
      <PremiumBanner
        subtitle="Premium Finishes"
        title="Luxury Apartments"
        description="Premium finishes, panoramic views, and concierge-style living. Experience the epitome of urban luxury with state-of-the-art amenities."
        buttonText="Explore Apartments"
        buttonLink="/properties?type=flat"
        imageSrc="/luxury-apartment-interior-panoramic-city-views.jpg"
        imageAlt="Luxury apartment interior"
        backgroundColor="from-primary/10 to-accent/10"
      />

      <PremiumDuplex />

      {/* Premium Banner - Premium Duplex */}
      <PremiumBanner
        subtitle="Two-Level Living"
        title="Premium Duplex Residences"
        description="Spacious two-level homes with elegant layouts and private terraces. Perfect for families seeking luxury and space combined."
        buttonText="View Duplexes"
        buttonLink="/properties?type=township"
        imageSrc="/spacious-duplex-home-elegant-layout-private-terrac.jpg"
        imageAlt="Premium duplex residence"
        reverse={true}
        backgroundColor="from-accent/10 to-secondary/10"
      />

      <TownshipLiving />

      {/* Premium Banner - Township Living */}
      <PremiumBanner
        subtitle="Planned Communities"
        title="Township Living (Premium)"
        description="Planned communities with parks, amenities, and a secure, upscale lifestyle. Live in a thriving community designed for modern living."
        buttonText="Discover Townships"
        buttonLink="/properties?type=layout"
        imageSrc="/planned-community-township-parks-amenities-gated-s.jpg"
        imageAlt="Premium township community"
        backgroundColor="from-secondary/10 to-primary/10"
      />

      <InvestmentGuide />
      <Testimonials />
      <ContactCTA />
      <Footer />
    </div>
  )
}
