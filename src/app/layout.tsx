
import type { Metadata } from "next"
import { Poppins, Playfair_Display } from "next/font/google"

import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import WhatsAppFloating from "@/components/layout/WhatsAppFloating"

import "./globals.css"

const poppins = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
})

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "TERAHAUS | Riflaje, Deck WPC și Placări Premium",

  description:
    "Descoperă colecțiile TERAHAUS de riflaje interior și exterior, deck WPC, piatră flexibilă și accesorii. Materiale premium pentru arhitectura contemporană.",

  metadataBase: new URL("https://www.terahaus.ro"),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ro"
      className="scroll-smooth"
    >
      <body
        className={`${poppins.className} ${poppins.variable} ${playfair.variable} min-h-screen flex flex-col bg-[#F8F7F4] text-[#242424] antialiased`}
      >

        <Header />

        <div className="flex-1 pt-[68px] lg:pt-[84px]">
          {children}
        </div>

        <Footer />

        <WhatsAppFloating />

      </body>
    </html>
  )
}
