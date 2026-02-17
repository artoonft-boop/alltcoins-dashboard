import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "@/styles/globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: {
    default: "Crowdfunding Central",
    template: "%s | Crowdfunding Central"
  },
  description: "Plataforma de crowdfunding comunitario. Descubre, apoya y financía proyectos increíbles que transforman tu comunidad.",
  keywords: ["crowdfunding", "proyectos comunitarios", "donaciones", "educación", "tecnología", "ambiente", "arte", "bienestar"],
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: "Crowdfunding Central",
    description: "Plataforma de crowdfunding comunitario. Descubre, apoya y financía proyectos increíbles.",
    url: "https://crowdfunding-central.com",
    siteName: "Crowdfunding Central",
    images: [
      {
        url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Crowdfunding Central"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Crowdfunding Central",
    description: "Plataforma de crowdfunding comunitario",
    images: ["https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=630&fit=crop"]
  }
}

import { RootLayoutClient } from "./layout-client"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="canonical" href="https://crowdfunding-central.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  )
}
