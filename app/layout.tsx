import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "GoldenBangle - Premium Golden Bangles",
  description: "Handcrafted 22K gold bangles with premium quality and expert craftsmanship",
  generator: "GoldenBangle",
  icons: {
    icon: [
      {
        url: "/fav.webp",
        media: "(prefers-color-scheme: light)",
      },
     
    ],
    
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
