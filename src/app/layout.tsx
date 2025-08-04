import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "BusinessFlow Pro - Complete Business Software Solutions | POS, HRM, Store Management",
  description:
    "Empower your business with comprehensive software solutions including Point of Sale (POS), Human Resource Management (HRM), Store Management, and more. Trusted by 10,000+ businesses worldwide.",
  keywords:
    "business software, POS system, point of sale, HRM software, human resources, store management, inventory tracking, appointment scheduling, business analytics, small business software, retail software",
  authors: [{ name: "BusinessFlow Pro" }],
  openGraph: {
    title: "BusinessFlow Pro - Complete Business Software Solutions",
    description:
      "Empower your business with POS, HRM, Store Management, and more. Comprehensive software solutions for modern businesses.",
    type: "website",
    locale: "en_US",
    url: "https://businessflowpro.com",
    siteName: "BusinessFlow Pro",
  },
  twitter: {
    card: "summary_large_image",
    title: "BusinessFlow Pro - Business Software Solutions",
    description: "Complete business software platform with POS, HRM, Store Management, and more.",
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}
