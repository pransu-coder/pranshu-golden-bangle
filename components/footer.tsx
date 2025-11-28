"use client"

import { useState } from "react"
import { motion, type Variants } from "framer-motion"

const columnVariants: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
}

// ------------------ DATA: sab content yahan se control hoga ------------------

const careDetails = {
  shipping: {
    title: "Shipping & Delivery",
    description:
      "Fast, insured delivery for every GoldenBangle order – packed securely with tamper-proof packaging.",
    points: [
      "Dispatch within 2–4 business days after order confirmation.",
      "Standard delivery: 4–7 working days depending on your pincode.",
      "Real-time tracking link shared via SMS & email.",
    ],
  },
  returns: {
    title: "Returns & Exchange",
    description:
      "Size galat aa gaya ya design change karna hai? Hum aapki madad ke liye ready hain.",
    points: [
      "7-day return / size exchange window from the date of delivery.",
      "Product unused, with tag & original box hona zaroori hai.",
      "Refunds processed within 5–7 business days after quality check.",
    ],
  },
  care: {
    title: "Care Instructions",
    description:
      "Thodi si care se aapke bangles hamesha naye jaise chamakenge.",
    points: [
      "Perfume, water aur harsh chemicals se direct contact avoid karein.",
      "Alag-alag pouches / boxes mein rakhein to prevent scratches.",
      "Soft cloth se gently wipe karein after every use.",
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    description:
      "Sizing, authenticity, custom orders – sabke answers humne ek jagah collect kiye hain.",
    points: [
      "22K hallmark purity verified on every bangle.",
      "Size guide available on product page for perfect fit.",
      "Custom order / bridal set ke liye direct WhatsApp support.",
    ],
  },
} as const

type CareKey = keyof typeof careDetails

const legalDetails = {
  privacy: {
    title: "Privacy Policy",
    description:
      "Aapka data safe hai. Hum sirf essential purposes ke liye hi information use karte hain.",
    points: [
      "Personal details sirf order processing & communication ke liye use hote hain.",
      "Hum aapka data third-party ko marketing ke liye sell/share nahi karte.",
      "Secure payment gateways ke through encrypted transactions.",
    ],
  },
  terms: {
    title: "Terms & Conditions",
    description:
      "Order place karne ke saath hi aap hamare standard terms se agree karte hain.",
    points: [
      "Gold purity hallmark stamp ke according hoti hai.",
      "Prices, offers & stock availability without prior notice change ho sakte hain.",
      "Please order place karne se pehle size & address carefully verify karein.",
    ],
  },
} as const

type LegalKey = keyof typeof legalDetails

// ---------------------------------------------------------------------------

export function Footer() {
  const [activeCare, setActiveCare] = useState<CareKey | null>(null)
  const [activeLegal, setActiveLegal] = useState<LegalKey | null>(null)

  const showCard = activeCare !== null || activeLegal !== null

  const currentCare = activeCare ? careDetails[activeCare] : null
  const currentLegal = activeLegal ? legalDetails[activeLegal] : null

  // title/description/points jo abhi dikhne wale hain
  const currentTitle = currentCare?.title ?? currentLegal?.title ?? ""
  const currentDescription =
    currentCare?.description ?? currentLegal?.description ?? ""
  const currentPoints = currentCare?.points ?? currentLegal?.points ?? []

  const handleCareClick = (key: CareKey) => {
    setActiveLegal(null) // legal clear
    setActiveCare(prev => (prev === key ? null : key)) // same pe click = close
  }

  const handleLegalClick = (key: LegalKey) => {
    setActiveCare(null) // care clear
    setActiveLegal(prev => (prev === key ? null : key))
  }

  return (
    <footer className="relative bg-black border-t border-yellow-400/20 overflow-hidden">
      {/* subtle glows + grid */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute -bottom-10 left-0 h-64 w-64 rounded-full bg-yellow-400 blur-3xl" />
        <div className="absolute -top-10 right-0 h-64 w-64 rounded-full bg-yellow-400 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.18] bg-[linear-gradient(120deg,rgba(148,163,184,0.15)_1px,transparent_1px)] bg-[length:180px_180px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-14 md:py-16">
        {/* top grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))]"
        >
          {/* brand / about */}
          <motion.div variants={columnVariants}>
            {/* SAME LOGO AS NAVBAR STYLE */}
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="px-3 py-1 rounded-full border border-yellow-400/40 bg-black/80 shadow-[0_0_16px_rgba(250,204,21,0.35)]">
                  <span className="text-xs tracking-[0.22em] uppercase text-yellow-200/80">
                    Golden
                  </span>
                </div>
              </div>
              <span className="text-2xl font-semibold bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400 bg-clip-text text-transparent">
                Bangle
              </span>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed max-w-md">
              Curated 22K gold bangles designed to complement every moment – from everyday elegance to grand
              celebrations. Crafted with precision, worn with pride.
            </p>

            <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-gray-400">
              <span className="rounded-full border border-yellow-400/30 bg-yellow-400/5 px-3 py-1">
                22K Hallmarked Gold
              </span>
              <span className="rounded-full border border-yellow-400/30 bg-yellow-400/5 px-3 py-1">
                Lifetime Polish Support
              </span>
              <span className="rounded-full border border-yellow-400/30 bg-yellow-400/5 px-3 py-1">
                Pan-India Shipping
              </span>
            </div>
          </motion.div>

          {/* quick links */}
          <motion.div variants={columnVariants}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#home" className="hover:text-yellow-300 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-yellow-300 transition-colors">
                  Collection
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-yellow-300 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-yellow-300 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>

          {/* customer care – naye tareeke se */}
          <motion.div variants={columnVariants}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">
              Customer Care
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button
                  onClick={() => handleCareClick("shipping")}
                  className="hover:text-yellow-300 transition-colors inline-flex items-center gap-1"
                >
                  <span className="text-xs">🚚</span> Shipping &amp; Delivery
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCareClick("returns")}
                  className="hover:text-yellow-300 transition-colors inline-flex items-center gap-1"
                >
                  <span className="text-xs">↩️</span> Returns &amp; Exchange
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCareClick("care")}
                  className="hover:text-yellow-300 transition-colors inline-flex items-center gap-1"
                >
                  <span className="text-xs">✨</span> Care Instructions
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCareClick("faq")}
                  className="hover:text-yellow-300 transition-colors inline-flex items-center gap-1"
                >
                  <span className="text-xs">❓</span> FAQ
                </button>
              </li>
            </ul>
          </motion.div>

          {/* newsletter / contact */}
          <motion.div variants={columnVariants}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">
              Stay in touch
            </h3>
            <p className="mb-3 text-sm text-gray-400">
              Be the first to know about new launches, bridal collections, and exclusive festive offers.
            </p>

            <div className="space-y-1 text-xs text-gray-400">
              <p>
                Email: <span className="text-yellow-300">pransu145@gmail.com</span>
              </p>
              <p>
                WhatsApp: <span className="text-yellow-300">+91-7518928670</span>
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* ---------- NAYA INFO CARD: yahan sab ka content dikhega ---------- */}
        {showCard && (
          <motion.div
            key={currentTitle} // change hone pe nice transition
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="mt-8 rounded-2xl border border-yellow-400/30 bg-black/70 px-4 py-4 md:px-6 md:py-5 shadow-[0_0_30px_rgba(250,204,21,0.15)]"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <h4 className="text-sm font-semibold text-yellow-200">{currentTitle}</h4>
                <p className="mt-1 text-xs text-gray-300 max-w-2xl">{currentDescription}</p>
              </div>

              <ul className="mt-2 md:mt-0 space-y-1.5 text-[11px] text-gray-300 max-w-md list-disc list-inside">
                {currentPoints.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}

        {/* bottom bar */}
        <div className="mt-10 border-t border-yellow-400/10 pt-5 flex flex-col gap-3 text-xs text-gray-500 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} GoldenBangle. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              className="hover:text-yellow-300 transition-colors"
              onClick={() => handleLegalClick("privacy")}
            >
              Privacy Policy
            </button>
            <button
              className="hover:text-yellow-300 transition-colors"
              onClick={() => handleLegalClick("terms")}
            >
              Terms &amp; Conditions
            </button>
            <div className="flex items-center gap-3">
              <span className="text-gray-400">Follow:</span>

              {/* social links – open in new tab */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="h-7 w-7 rounded-full border border-yellow-400/40 text-[10px] text-yellow-300 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition"
              >
                f
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="h-7 w-7 rounded-full border border-yellow-400/40 text-[10px] text-yellow-300 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition"
              >
                ig
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="h-7 w-7 rounded-full border border-yellow-400/40 text-[10px] text-yellow-300 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition"
              >
                in
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
