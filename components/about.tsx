"use client"

import { motion, type Variants } from "framer-motion"

export function AboutSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  }

  const features = [
    {
      title: "Handcrafted Perfection",
      text: "Each bangle is shaped, finished and polished by master karigars who treat every piece as a one-of-one creation.",
    },
    {
      title: "Timeless Design",
      text: "We blend traditional Indian motifs with clean modern lines, so your bangle looks perfect with saree and with denim.",
    },
    {
      title: "Certified Purity",
      text: "Every piece is hallmarked, quality checked multiple times and backed by our long-term care and polish support.",
    },
  ]

  return (
    <section id="about" className="py-32 bg-black relative overflow-hidden">
      {/* soft gold glows + subtle grid */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-10 right-16 w-80 h-80 bg-yellow-400 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-16 w-96 h-96 bg-yellow-400 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(148,163,184,0.09)_1px,transparent_1px)] bg-[length:160px_160px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" as const }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-black/70 px-3 py-1 text-[10px] tracking-[0.22em] uppercase text-yellow-200/80 mb-4">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.9)]" />
            Our Story
          </div>

          <motion.h2 className="text-5xl md:text-7xl font-bold mb-5 text-balance">
  <span className="text-white">About </span>
  <motion.span
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ delay: 0.3, duration: 0.6 }}
    viewport={{ once: true }}
    className="inline-block bg-gradient-to-r from-yellow-300 via-yellow-200 to-yellow-400 bg-clip-text text-transparent"
  >
    GoldenBangle
  </motion.span>
</motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto text-pretty"
          >
            We create premium gold bangles that celebrate elegance, tradition, and individuality. Every curve, every
            detail, and every shine is designed to make you feel special.
          </motion.p>
        </motion.div>

        {/* content grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12 items-start"
        >
          {/* left: story */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* subtle highlight strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" as const }}
              viewport={{ once: true }}
              className="rounded-2xl border border-yellow-400/25 bg-gradient-to-r from-yellow-400/10 via-yellow-400/5 to-transparent px-4 py-3 md:px-5 md:py-4 shadow-[0_0_30px_rgba(250,204,21,0.08)]"
            >
              <p className="text-sm md:text-base text-gray-100">
                From{" "}
                <span className="text-yellow-300 font-medium">
                  bridal sets and heirloom pieces
                </span>{" "}
                to everyday bangles you never want to take off, GoldenBangle is built around one promise: jewellery that
                feels as good as it looks.
              </p>
            </motion.div>

            <motion.p className="text-gray-300 text-base md:text-lg leading-relaxed">
              Our journey started with a simple idea – bring fine jewellery craftsmanship into everyday luxury. We work
              with skilled artisans who have spent years perfecting the art of gold bangle making, ensuring comfort,
              balance and symmetry in every piece.
            </motion.p>

            <motion.p className="text-gray-400 text-sm md:text-base leading-relaxed">
              Each bangle goes through multiple stages of hand-finishing, polishing and inspection before it reaches
              you. From sourcing certified gold to hallmarking and final shine, we obsess over the details so you can
              simply enjoy the glow.
            </motion.p>

            <motion.div className="flex flex-wrap gap-3 mt-4">
              <motion.div
                whileHover={{ scale: 1.05, y: -3 }}
                transition={{ type: "spring" as const, stiffness: 260, damping: 18 }}
                className="px-4 py-2 rounded-full border border-yellow-400/40 bg-yellow-400/10 text-yellow-300 text-sm font-medium"
              >
                22K Hallmarked Gold
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -3 }}
                transition={{ type: "spring" as const, stiffness: 260, damping: 18 }}
                className="px-4 py-2 rounded-full border border-yellow-400/40 bg-yellow-400/10 text-yellow-300 text-sm font-medium"
              >
                Handcrafted Details
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -3 }}
                transition={{ type: "spring" as const, stiffness: 260, damping: 18 }}
                className="px-4 py-2 rounded-full border border-yellow-400/40 bg-yellow-400/10 text-yellow-300 text-sm font-medium"
              >
                Everyday Luxury
              </motion.div>
            </motion.div>
          </motion.div>

          {/* right: feature cards */}
          <motion.div
            variants={itemVariants}
            className="space-y-4 bg-gradient-to-br from-gray-900/85 to-gray-950/95 border border-yellow-400/25 rounded-2xl p-6 md:p-7 shadow-[0_18px_45px_rgba(0,0,0,0.8)] backdrop-blur"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 22 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  delay: index * 0.15 + 0.15,
                  duration: 0.5,
                  ease: "easeOut" as const,
                }}
                viewport={{ once: true }}
                className="relative border-b border-yellow-400/10 last:border-b-0 pb-4 last:pb-0"
              >
                {/* small numbered badge */}
                <div className="absolute -left-3 top-1.5">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full border border-yellow-400/60 bg-black text-[11px] font-semibold text-yellow-300 shadow-[0_0_12px_rgba(250,204,21,0.6)]">
                    0{index + 1}
                  </div>
                </div>

                <h3 className="pl-6 text-lg font-semibold text-white mb-1.5">
                  {feature.title}
                </h3>
                <p className="pl-6 text-gray-400 text-sm leading-relaxed">
                  {feature.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
