"use client"

import React, { useState, useEffect, type FormEvent } from "react"
import { motion, type Variants } from "framer-motion"

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [submittedData, setSubmittedData] = useState<FormState | null>(null)
  const [showCard, setShowCard] = useState(false)

  // Auto hide success card after 5 seconds
  useEffect(() => {
    if (!showCard) return
    const timer = setTimeout(() => {
      setShowCard(false)
    }, 5000)
    return () => clearTimeout(timer)
  }, [showCard])

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!form.name || !form.email || !form.message) {
      // yahan toast / alert add kar sakte ho
      return
    }

    setSubmittedData(form)
    setShowCard(true)

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    })
  }

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-gradient-to-b from-black via-[#050509] to-black relative overflow-hidden"
    >
      {/* background glows + subtle grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-24 left-10 w-72 h-72 bg-yellow-400 rounded-full blur-3xl opacity-40" />
        <div className="absolute bottom-16 right-4 md:right-16 w-64 md:w-80 h-64 md:h-80 bg-yellow-400 rounded-full blur-3xl opacity-40" />
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(120deg,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[length:160px_160px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 overflow-x-hidden">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-black/70 px-3 py-1 text-[10px] tracking-[0.22em] uppercase text-yellow-200/80 mb-4">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.9)]" />
            Contact
          </div>

          {/* 🔥 FIXED HEADING 🔥 */}
          <motion.h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-balance">
            <span className="text-white">
              Support &{" "}
            </span>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
              className="inline-block bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400 bg-clip-text text-transparent"
            >
              Assistance
            </motion.span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto text-pretty"
          >
            Have a custom design in mind, or need help choosing the perfect bangle? Send us a
            message and we&apos;ll get back to you shortly.
          </motion.p>
        </motion.div>

        {/* form + contact info */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-[1.2fr_0.9fr] gap-8 md:gap-10"
        >
          {/* form */}
          <div suppressHydrationWarning>
            <motion.form
              variants={itemVariants}
              className="bg-gradient-to-br from-gray-900/85 via-gray-950/95 to-black border border-yellow-400/25 rounded-2xl p-5 sm:p-6 md:p-8 shadow-[0_18px_45px_rgba(0,0,0,0.85)] space-y-5 backdrop-blur"
              onSubmit={handleSubmit}
            >
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div className="space-y-1.5">
                  <label className="text-sm text-gray-300">Full Name</label>
                  <input
                    className="w-full rounded-lg bg-black/40 border border-gray-700/60 px-3 py-2.5 text-sm text-white outline-none placeholder:text-gray-500 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/60"
                    placeholder="Enter your name"
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm text-gray-300">Email</label>
                  <input
                    className="w-full rounded-lg bg-black/40 border border-gray-700/60 px-3 py-2.5 text-sm text-white outline-none placeholder:text-gray-500 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/60"
                    placeholder="you@example.com"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                  />
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-1.5">
                <label className="text-sm text-gray-300">Subject</label>
                <input
                  className="w-full rounded-lg bg-black/40 border border-gray-700/60 px-3 py-2.5 text-sm text-white outline-none placeholder:text-gray-500 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/60"
                  placeholder="Custom bangle, order help, etc."
                  type="text"
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                />
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-1.5">
                <label className="text-sm text-gray-300">Message</label>
                <textarea
                  className="w-full rounded-lg bg-black/40 border border-gray-700/60 px-3 py-2.5 text-sm text-white outline-none placeholder:text-gray-500 min-h-[140px] resize-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400/60"
                  placeholder="Tell us more about what you are looking for..."
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                />
              </motion.div>

              <motion.button
                whileHover={{
                  scale: 1.03,
                  backgroundColor: "#fde047",
                  boxShadow: "0 0 18px rgba(250, 204, 21, 0.7)",
                }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full md:w-auto px-6 py-2.5 rounded-lg bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400 text-black font-semibold text-sm shadow-md"
              >
                Send Message
              </motion.button>
            </motion.form>
          </div>

          {/* contact info / side block */}
          <motion.div
            variants={itemVariants}
            className="space-y-5 bg-gradient-to-br from-yellow-400/12 via-yellow-500/8 to-transparent border border-yellow-400/35 rounded-2xl p-5 sm:px-6 md:p-7 text-sm text-gray-200 shadow-[0_18px_45px_rgba(0,0,0,0.85)] backdrop-blur"
          >
            <motion.h3 className="text-lg sm:text-xl font-semibold text-white mb-2 flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-yellow-400/20 text-yellow-300 text-xs">
                ✉
              </span>
              Contact Details
            </motion.h3>

            <p className="text-gray-300 text-sm sm:text-[15px]">
              Reach out for bulk orders, bridal collections, custom sizes or personalised
              engraving options. We&apos;re happy to help you choose the perfect bangle.
            </p>

            <div className="space-y-3 pt-2">
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                viewport={{ once: true }}
                className="flex flex-col"
              >
                <span className="text-gray-400 text-[11px] uppercase tracking-wide">
                  Email
                </span>
                <span className="text-yellow-300 font-medium text-sm">
                  pransu145@gmail.com
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.4, ease: "easeOut" }}
                viewport={{ once: true }}
                className="flex flex-col"
              >
                <span className="text-gray-400 text-[11px] uppercase tracking-wide">
                  Phone / WhatsApp
                </span>
                <span className="text-yellow-300 font-medium text-sm">
                  +91-7518928670
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
                viewport={{ once: true }}
                className="flex flex-col"
              >
                <span className="text-gray-400 text-[11px] uppercase tracking-wide">
                  Store Hours
                </span>
                <span className="text-gray-200 text-sm">
                  Mon – Sat: 10:00 AM – 8:00 PM
                  <br />
                  Sunday: Online support only
                </span>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4, ease: "easeOut" }}
              viewport={{ once: true }}
              className="pt-3 border-t border-yellow-400/25 mt-3"
            >
              <p className="text-gray-300 text-sm">
                Prefer chat? Add us on{" "}
                <span className="text-yellow-300 font-medium">WhatsApp</span>, share your
                favourite design reference and we&apos;ll suggest bangle styles curated just
                for you.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Success card – auto close + manual close */}
        {showCard && submittedData && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="mt-8 rounded-2xl border border-emerald-400/40 bg-gradient-to-r from-emerald-500/12 via-yellow-400/7 to-transparent px-4 sm:px-5 md:px-6 py-4 md:py-5 shadow-xl backdrop-blur w-full"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="min-w-0">
                <p className="text-emerald-300 text-sm font-semibold flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/20 text-xs">
                    ✓
                  </span>
                  Message sent successfully
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Thank you{" "}
                  <span className="font-medium text-yellow-300">
                    {submittedData?.name || "Guest"}
                  </span>
                  , we&apos;ll get back to you soon on{" "}
                  <span className="font-medium text-yellow-300">
                    {submittedData?.email || "your email"}
                  </span>
                  .
                </p>
                <div className="mt-3 text-xs text-gray-400 space-y-1 break-words">
                  {submittedData?.subject && (
                    <p>
                      <span className="text-gray-500">Subject:</span>{" "}
                      <span className="text-gray-200">
                        {submittedData.subject}
                      </span>
                    </p>
                  )}
                  {submittedData?.message && (
                    <p>
                      <span className="text-gray-500">Message:</span>{" "}
                      <span className="text-gray-200">
                        {submittedData.message}
                      </span>
                    </p>
                  )}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowCard(false)}
                className="self-start md:self-auto rounded-full border border-emerald-400/60 px-4 py-1.5 text-xs font-medium text-emerald-200 hover:bg-emerald-400/10 whitespace-nowrap"
              >
                Close
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
