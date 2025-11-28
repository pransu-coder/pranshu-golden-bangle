"use client"

import { motion } from "framer-motion"
import { FloatingBangle } from "./floating-bangle"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen bg-gradient-to-br from-slate-950 via-gray-950 to-black overflow-hidden"
    >
      {/* 3D Gold Bangle in background */}
      <FloatingBangle />

      {/* soft gold glows + subtle grid */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-10 h-72 w-72 rounded-full bg-yellow-400/25 blur-3xl" />
        <div className="absolute bottom-[-120px] right-10 h-[320px] w-[320px] rounded-full bg-yellow-500/20 blur-[110px]" />
        <div className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(circle_at_top,_rgba(248,250,252,0.18),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(15,23,42,0.8),_transparent_60%)]" />
        <div className="absolute inset-0 opacity-[0.18] bg-[linear-gradient(120deg,rgba(148,163,184,0.16)_1px,transparent_1px)] bg-[length:180px_180px]" />
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* small badge */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-black/70 px-3 py-1 mb-5"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
            <span className="text-[10px] tracking-[0.24em] uppercase text-yellow-200/90">
              22K Hallmarked Gold
            </span>
          </motion.div>

          {/* main heading for gold bangles brand */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-5 text-balance leading-tight"
          >
            Timeless{" "}
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400 bg-clip-text text-transparent">
              Gold Bangles
            </span>
          </motion.h1>

          {/* subtitle – jewellery vibe, thodi Hinglish */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-300 mb-7 text-pretty max-w-2xl mx-auto"
          >
           Luxury that rests on your wrist. Pure 22K brilliance, handcrafted to perfection — made to shine effortlessly through celebrations, traditions, and your everyday story.
          </motion.p>

          {/* small feature chips */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mb-9"
          >
            {["Handcrafted Karigar Finish", "Lifetime Polish Support", "Custom Size & Bridal Sets"].map((tag) => (
              <div
                key={tag}
                className="px-4 py-1.5 rounded-full border border-yellow-400/30 bg-black/60 text-xs md:text-sm text-yellow-100"
              >
                {tag}
              </div>
            ))}
          </motion.div>

          {/* primary CTA button – scrolls to collection */}
          <motion.button
            onClick={() => document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" })}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            whileHover={{
              scale: 1.08,
              boxShadow: "0 0 30px rgba(250, 204, 21, 0.7)",
              backgroundColor: "#fde047",
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400 hover:bg-yellow-300 text-black px-8 py-3 rounded-full font-bold text-base md:text-lg transition shadow-[0_15px_35px_rgba(250,204,21,0.45)]"
          >
            Explore Collection
          </motion.button>

          {/* optional note line */}
          <p className="mt-4 text-xs md:text-sm text-gray-400">
            Custom bridal sets & bulk orders available on request.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
