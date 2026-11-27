import type React from "react"
import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { AuthProvider } from "@/components/auth/auth-provider"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const _poppins = Poppins({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Shreetaj Realtor - Premium Real Estate Solutions | Properties, Flats, Plots, Layouts, Township",
  description:
    "Discover your dream property with Shreetaj Realtor. Premier real estate listings, expert guidance, and exceptional service. Browse luxury flats, plots, layouts, and townships.",
  keywords: "real estate, properties for sale, flats, plots, layouts, township, realtor, property listings",
  creator: "Shreetaj Realtor",
  generator: "v0.app",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shreetajrealtor.com",
    title: "Shreetaj Realtor - Premium Real Estate Solutions",
    description: "Find your dream property with expert real estate services",
    siteName: "Shreetaj Realtor",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${_inter.variable} ${_poppins.variable} font-sans antialiased bg-background text-foreground`}>
        <AuthProvider>
          {children}
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
