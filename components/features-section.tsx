"use client"

import { motion, type Variants } from "framer-motion"

export function FeaturesSection() {
  const features = [
    {
      icon: "✨",
      title: "Premium Quality",
      description: "100% authentic 22K hallmarked gold, crafted to last generations with consistent shine and purity.",
      tags: ["22K Hallmarked", "Purity Checked", "Lifetime Shine"],
    },
    {
      icon: "🎨",
      title: "Expert Craftsmanship",
      description:
        "Each bangle is meticulously handcrafted by master karigars, blending traditional artistry with modern comfort.",
      tags: ["Handcrafted", "Comfort Fit", "Fine Detailing"],
    },
    {
      icon: "🛡️",
      title: "Lifetime Assurance",
      description:
        "From free polish support to post-purchase guidance, we stay with you long after your bangle reaches you.",
      tags: ["Lifetime Support", "Care Guidance", "Trusted Service"],
    },
  ]

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9, y: 40 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        type: "spring" as const,
        stiffness: 120,
      },
    },
  }

  return (
    <section className="py-32 bg-gradient-to-b from-black via-[#050509] to-gray-950 relative overflow-hidden">
      {/* background ornaments */}
      <div className="pointer-events-none absolute inset-0">
        {/* soft radial glow */}
        <div className="absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-yellow-400/20 blur-3xl opacity-40" />
        {/* subtle grid lines */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#facc1515,_transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[length:140px_140px] opacity-30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-black/60 px-3 py-1 text-xs tracking-[0.2em] uppercase text-yellow-200/80 mb-4">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.9)]" />
            Why Choose Us
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white text-balance">
            Crafted For Those Who{" "}
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400 bg-clip-text text-transparent">
              Notice the Details
            </span>
          </h2>

          <p className="mt-4 text-sm md:text-base text-gray-400 max-w-2xl mx-auto">
            It&apos;s not just jewellery, it&apos;s a story on your wrist. Every curve, polish and sparkle is designed to
            feel personal.
          </p>
        </motion.div>

        {/* feature cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8"
        >
          {features.map((feature, i) => {
            const isCenter = i === 1
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{
                  y: -18,
                  boxShadow: "0 28px 60px rgba(250,204,21,0.18)",
                }}
                className={[
                  "relative rounded-2xl border backdrop-blur-xl p-[1px] transition-all duration-300",
                  isCenter
                    ? "border-yellow-400/60 bg-gradient-to-b from-yellow-400/30 via-yellow-400/5 to-transparent"
                    : "border-yellow-400/20 bg-gradient-to-b from-yellow-400/15 via-black/60 to-black",
                ].join(" ")}
              >
                {/* inner card */}
                <div className="relative h-full rounded-2xl bg-gradient-to-br from-black/90 via-gray-900/80 to-black/90 px-6 py-7 flex flex-col">
                  {/* glow corner */}
                  <div className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-yellow-400/20 blur-2xl" />

                  {/* number badge */}
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-yellow-400/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-yellow-200/90">
                      <span className="text-[9px] opacity-90">Reason</span>
                      <span className="text-[10px]">{`0${i + 1}`}</span>
                    </div>
                    {isCenter && (
                      <motion.span
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" as const }}
                        viewport={{ once: true }}
                        className="text-[10px] font-semibold uppercase tracking-[0.18em] text-yellow-300/90"
                      >
                        Signature Pick
                      </motion.span>
                    )}
                  </div>

                  {/* icon */}
                  <motion.div
                    initial={{ scale: 0.9, rotate: 0 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    whileHover={{ scale: 1.1, rotate: 6 }}
                    transition={{ type: "spring" as const, stiffness: 190, damping: 14 }}
                    className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-300 to-yellow-500 text-2xl shadow-[0_0_18px_rgba(250,204,21,0.9)]"
                  >
                    {feature.icon}
                  </motion.div>

                  {/* title */}
                  <h3 className="text-xl md:text-2xl font-semibold text-white mb-2.5">
                    {feature.title}
                  </h3>

                  {/* divider line */}
                  <div className="relative mb-4 h-px w-full overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/70 to-transparent" />
                  </div>

                  {/* description */}
                  <p className="text-sm md:text-[15px] text-gray-300 leading-relaxed flex-1">
                    {feature.description}
                  </p>

                  {/* tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {feature.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full border border-yellow-400/25 bg-yellow-400/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-yellow-100/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
