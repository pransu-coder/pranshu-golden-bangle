"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { HiMenuAlt3, HiX } from "react-icons/hi"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])


  return (
    <>
      {/* TOP NAVBAR */}
      <motion.nav
        initial={{ y: -35, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 w-full z-50 backdrop-blur-md bg-black/80 transition-all duration-300
          ${scrolled ? "border-b border-yellow-400/50 shadow-[0_0_20px_rgba(250,204,21,0.25)]" : "border-transparent"}
        `}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">


          {/* ── LOGO ─────────────────────────────── */}
          <div className="flex items-center gap-2 cursor-pointer select-none">
            <div className="px-3 py-1 rounded-full border border-yellow-400/40 bg-black/60 shadow-[0_0_20px_rgba(250,204,21,0.4)]">
              <span className="text-xs tracking-widest uppercase text-yellow-300 font-semibold">
                Golden
              </span>
            </div>
            <span className="text-2xl font-semibold bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400 bg-clip-text text-transparent">
              Bangle
            </span>
          </div>


          {/* ── Deskop Nav Links ─────────────────── */}
          <div className="hidden md:flex gap-8 text-sm font-medium text-white">
            {["Home", "Collection", "About"].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ scale: 1.15, color: "#facc15" }}
                transition={{ type:"spring", stiffness:200 }}
                className="relative group cursor-pointer"
              >
                {item}
                {/* Underline hover */}
                <span className="absolute left-0 -bottom-1 w-0 group-hover:w-full h-[2px] transition-all duration-300 bg-yellow-400 rounded-full"></span>
              </motion.a>
            ))}
          </div>


          {/* ── Desktop Contact Button ─────── */}
          <motion.button
            whileHover={{
              scale: 1.12,
              backgroundColor: "#fde047",
              boxShadow: "0 0 30px rgba(250,204,21,0.6)",
            }}
            whileTap={{ scale: 0.92 }}
            transition={{ type:"spring", stiffness:250, damping:15 }}
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" })}
            className="hidden md:inline-block bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400 text-black px-6 py-2.5 rounded-full font-semibold text-sm shadow-[0_0_14px_rgba(250,204,21,0.4)]"
          >
            Contact Now 
          </motion.button>


          {/* ── Mobile Hamburger ───────────── */}
          <button className="text-yellow-300 text-3xl md:hidden" onClick={() => setOpen(!open)}>
            {open ? <HiX /> : <HiMenuAlt3 />}
          </button>

        </div>
      </motion.nav>


      {/* MOBILE MENU DROPDOWN */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden fixed top-14 left-0 w-full bg-black/95 border-b border-yellow-400/40 
                     shadow-[0_10px_40px_rgba(250,204,21,0.1)] p-5 space-y-5 z-[999]"
        >
          {["Home", "Collection", "About"].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              whileHover={{ scale:1.15, color:"#facc15" }}
              className="block text-white text-lg font-medium"
            >
              {item}
            </motion.a>
          ))}

          {/* Mobile Contact Button */}
          <motion.button
            whileTap={{ scale:0.9 }}
            whileHover={{ scale:1.05, backgroundColor:"#fde047" }}
            transition={{ type:"spring", stiffness:200 }}
            onClick={() => {
              setOpen(false)
              document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" })
            }}
            className="w-full bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400 text-black py-2.5 rounded-full font-semibold shadow-[0_0_18px_rgba(250,204,21,0.5)]"
          >
            Contact Now
          </motion.button>
        </motion.div>
      )}
    </>
  )
}
