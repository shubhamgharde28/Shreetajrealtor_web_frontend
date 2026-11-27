import { Calendar, FileText, AlertTriangle, Scale, Shield, Gavel } from "lucide-react"

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-secondary to-secondary/90 text-white py-20 pt-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-8 h-8" />
            <h1 className="text-4xl md:text-5xl font-bold">Terms of Service</h1>
          </div>
          <p className="text-xl text-white/90 max-w-2xl">
            Please read these terms carefully before using our real estate services and website.
          </p>
          <div className="flex items-center gap-2 mt-6 text-white/80">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">Last updated: November 8, 2025</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-none">
          
          {/* Introduction */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <Scale className="w-6 h-6 text-secondary" />
              Agreement to Terms
            </h2>
            <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
              <p className="text-gray-700 leading-relaxed">
                These Terms of Service ("Terms") govern your use of the Shree Taj Realtor website and services. 
                By accessing our website or using our services, you agree to be bound by these Terms. If you do not 
                agree to these Terms, please do not use our services.
              </p>
            </div>
          </section>

          {/* Services Description */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Services</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 border border-gray-200 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Real Estate Services</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Property buying and selling assistance</li>
                  <li>• Property rental and leasing services</li>
                  <li>• Market analysis and property valuations</li>
                  <li>• Investment property consulting</li>
                </ul>
              </div>

              <div className="p-6 border border-gray-200 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Digital Services</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li>• Online property listings and search</li>
                  <li>• Virtual property tours and viewings</li>
                  <li>• Document management and processing</li>
                  <li>• Client portal and communication tools</li>
                </ul>
              </div>
            </div>
          </section>

          {/* User Responsibilities */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">User Responsibilities</h2>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-secondary font-bold text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Accurate Information</h4>
                  <p className="text-gray-600 text-sm">Provide accurate, current, and complete information during registration and transactions.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-secondary font-bold text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Lawful Use</h4>
                  <p className="text-gray-600 text-sm">Use our services only for lawful purposes and in compliance with all applicable laws.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-secondary font-bold text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Security</h4>
                  <p className="text-gray-600 text-sm">Maintain the security of your account credentials and notify us of any unauthorized access.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Prohibited Activities */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-red-500" />
              Prohibited Activities
            </h2>
            
            <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
              <p className="text-gray-700 mb-4">You may not use our services to:</p>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Violate any laws or regulations</li>
                  <li>• Infringe on intellectual property rights</li>
                  <li>• Transmit harmful or malicious code</li>
                  <li>• Engage in fraudulent activities</li>
                </ul>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Harass or abuse other users</li>
                  <li>• Interfere with website operations</li>
                  <li>• Collect user data without permission</li>
                  <li>• Impersonate others or entities</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Intellectual Property */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Intellectual Property</h2>
            
            <div className="space-y-6">
              <div className="p-6 border-l-4 border-secondary bg-secondary/5">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Our Content</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  All content on our website, including but not limited to text, graphics, logos, images, and software, 
                  is the property of Shree Taj Realtor and is protected by copyright and other intellectual property laws.
                </p>
              </div>
              
              <div className="p-6 border-l-4 border-secondary bg-secondary/5">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">User Content</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  By submitting content to our website, you grant us a non-exclusive, royalty-free license to use, 
                  modify, and display such content in connection with our services.
                </p>
              </div>
            </div>
          </section>

          {/* Disclaimers */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <Shield className="w-6 h-6 text-secondary" />
              Disclaimers & Limitations
            </h2>
            
            <div className="space-y-4">
              <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Service Availability</h3>
                <p className="text-gray-700 text-sm">
                  We strive to maintain continuous service availability but do not guarantee uninterrupted access. 
                  Services may be temporarily unavailable for maintenance or technical issues.
                </p>
              </div>
              
              <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Property Information</h3>
                <p className="text-gray-700 text-sm">
                  While we strive for accuracy, property information may change without notice. We recommend 
                  independent verification of all property details before making decisions.
                </p>
              </div>
            </div>
          </section>

          {/* Limitation of Liability */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Limitation of Liability</h2>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                To the fullest extent permitted by law, Shree Taj Realtor shall not be liable for any indirect, 
                incidental, special, consequential, or punitive damages arising from your use of our services.
              </p>
              <p className="text-gray-700 text-sm leading-relaxed">
                Our total liability to you for any claims arising from these Terms or our services shall not 
                exceed the amount you paid for our services in the 12 months preceding the claim.
              </p>
            </div>
          </section>

          {/* Governing Law */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <Gavel className="w-6 h-6 text-secondary" />
              Governing Law
            </h2>
            
            <div className="p-6 border border-gray-200 rounded-lg">
              <p className="text-gray-700 text-sm leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of India. Any disputes 
                arising from these Terms or our services shall be subject to the exclusive jurisdiction of the 
                courts in Mumbai, Maharashtra.
              </p>
            </div>
          </section>

          {/* Contact Information */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Questions About These Terms</h2>
            <div className="bg-secondary/5 p-6 rounded-lg">
              <p className="text-gray-700 mb-4">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <div className="space-y-2 text-sm text-gray-600">
                <p><strong>Email:</strong> legal@shreetajrealtor.com</p>
                <p><strong>Phone:</strong> +91 88888 88888</p>
                <p><strong>Address:</strong> 123 Real Estate Ave, Business District, Mumbai</p>
              </div>
            </div>
          </section>

          {/* Updates */}
          <section className="mb-12">
            <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Changes to Terms</h3>
              <p className="text-gray-700 text-sm">
                We reserve the right to modify these Terms at any time. We will notify you of any changes by 
                posting the new Terms on this page. Your continued use of our services after such modifications 
                constitutes acceptance of the updated Terms.
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}