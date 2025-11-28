"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CollectionSection } from "@/components/collection-section"
import { FeaturesSection } from "@/components/features-section"
import { AboutSection } from "@/components/about"
import { ContactSection } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="w-full bg-black">
      <Navbar />
      <HeroSection />
      <CollectionSection />
      <FeaturesSection />
      <AboutSection />
       <ContactSection /> 
       <Footer/>
      
    
    </main>
  )
}
