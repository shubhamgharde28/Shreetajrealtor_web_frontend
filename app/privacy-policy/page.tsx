import { Calendar, Shield, Eye, Lock, Mail, Phone } from "lucide-react"

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-secondary to-secondary/90 text-white py-20 pt-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-8 h-8" />
            <h1 className="text-4xl md:text-5xl font-bold">Privacy Policy</h1>
          </div>
          <p className="text-xl text-white/90 max-w-2xl">
            Your privacy is important to us. Learn how we collect, use, and protect your personal information.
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
              <Eye className="w-6 h-6 text-primary" />
              Introduction
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Shree Taj Realtor ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy 
              explains how we collect, use, disclose, and safeguard your information when you visit our website or 
              use our real estate services.
            </p>
          </section>

          {/* Information We Collect */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Personal Information</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Name and contact information (email, phone, address)</li>
                  <li>• Property preferences and search criteria</li>
                  <li>• Financial information for property transactions</li>
                  <li>• Communication records and correspondence</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Automatic Information</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• IP address and device information</li>
                  <li>• Browser type and version</li>
                  <li>• Pages visited and time spent on our website</li>
                  <li>• Referring website information</li>
                </ul>
              </div>
            </div>
          </section>

          {/* How We Use Information */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
            <div className="grid gap-4">
              <div className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Property Services</h4>
                  <p className="text-gray-600 text-sm">To provide real estate services, property searches, and transaction support.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Communication</h4>
                  <p className="text-gray-600 text-sm">To respond to inquiries, send updates, and provide customer support.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Legal Compliance</h4>
                  <p className="text-gray-600 text-sm">To comply with legal obligations and protect our rights and interests.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Data Protection */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <Lock className="w-6 h-6 text-primary" />
              Data Protection & Security
            </h2>
            <div className="bg-gradient-to-r from-primary/5 to-primary/10 p-6 rounded-lg">
              <p className="text-gray-700 leading-relaxed mb-4">
                We implement appropriate technical and organizational security measures to protect your personal 
                information against unauthorized access, alteration, disclosure, or destruction.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900">Technical Measures:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• SSL encryption for data transmission</li>
                    <li>• Secure server infrastructure</li>
                    <li>• Regular security updates and monitoring</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900">Organizational Measures:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Access controls and authentication</li>
                    <li>• Staff training on data protection</li>
                    <li>• Regular security audits and assessments</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Your Rights */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 border-l-4 border-primary bg-primary/5">
                  <h4 className="font-semibold text-gray-900">Access & Correction</h4>
                  <p className="text-sm text-gray-600">Request access to your data and correct inaccuracies</p>
                </div>
                <div className="p-4 border-l-4 border-primary bg-primary/5">
                  <h4 className="font-semibold text-gray-900">Data Portability</h4>
                  <p className="text-sm text-gray-600">Request a copy of your data in a structured format</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-4 border-l-4 border-primary bg-primary/5">
                  <h4 className="font-semibold text-gray-900">Erasure</h4>
                  <p className="text-sm text-gray-600">Request deletion of your personal information</p>
                </div>
                <div className="p-4 border-l-4 border-primary bg-primary/5">
                  <h4 className="font-semibold text-gray-900">Opt-out</h4>
                  <p className="text-sm text-gray-600">Withdraw consent for marketing communications</p>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-4">
                If you have questions about this Privacy Policy or want to exercise your rights, please contact us:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="text-gray-700">privacy@shreetajrealtor.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="text-gray-700">+91 88888 88888</span>
                </div>
              </div>
            </div>
          </section>

          {/* Updates */}
          <section className="mb-12">
            <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Policy Updates</h3>
              <p className="text-gray-700 text-sm">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting 
                the new Privacy Policy on this page and updating the "Last updated" date.
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}