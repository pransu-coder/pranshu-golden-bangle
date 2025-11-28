"use client"

import { useState, useEffect } from "react"
import { motion, type Variants } from "framer-motion"

type Category = "All" | "Classic" | "Diamond" | "Bridal" | "Everyday" | "Minimal"

interface Product {
  name: string
  price: string
  description: string
  image: string
  category: Category
  rating: number
  reviews: number
}

export function CollectionSection() {
  const products: Product[] = [
    {
      name: "Classic Gold Bangle",
      price: "$299",
      description: "Pure 22K gold with traditional design",
      image: "/golden-bangle-jewelry.webp",
      category: "Classic",
      rating: 4.7,
      reviews: 128,
    },
    {
      name: "Diamond Studded Elegance",
      price: "$599",
      description: "Elegant bangle with diamond accents",
      image: "/diamond-studded-gold-bangle.jpg",
      category: "Diamond",
      rating: 4.9,
      reviews: 96,
    },
    {
      name: "Pearl Crown Bangle",
      price: "$449",
      description: "Luxurious gold with pearl details",
      image: "/pearl-gold-bangle.jpg",
      category: "Bridal",
      rating: 4.8,
      reviews: 73,
    },
    {
      name: "Minimalist Fine Band",
      price: "$199",
      description: "Simple elegant thin gold bangle",
      image: "/thin-minimalist-gold-bangle.jpg",
      category: "Minimal",
      rating: 4.5,
      reviews: 51,
    },
    {
      name: "Heritage Filigree Bangle",
      price: "$359",
      description: "Vintage filigree work inspired by royal designs",
      image: "/heri.jpg",
      category: "Classic",
      rating: 4.8,
      reviews: 84,
    },
    {
      name: "Lotus Diamond Kada",
      price: "$799",
      description: "Diamond-studded lotus motif kada",
      image: "/lo.webp",
      category: "Diamond",
      rating: 4.9,
      reviews: 65,
    },
    {
      name: "Bridal Layered Charm",
      price: "$899",
      description: "Heavy bridal kada with layered patterns",
      image: "/charm.webp",
      category: "Bridal",
      rating: 4.6,
      reviews: 102,
    },
    {
      name: "Daily Wear Comfort",
      price: "$189",
      description: "Lightweight everyday gold bangle",
      image: "/eve.jpg",
      category: "Everyday",
      rating: 4.1,
      reviews: 39,
    },
    {
      name: "Twist Rope Classic",
      price: "$329",
      description: "Twisted rope-style classic gold bangle",
      image: "/twist.webp",
      category: "Classic",
      rating: 4.6,
      reviews: 57,
    },
    {
      name: "Halo Diamond Circle",
      price: "$649",
      description: "Circular halo diamonds on a sleek band",
      image: "/halo.webp",
      category: "Diamond",
      rating: 4.8,
      reviews: 61,
    },
    {
      name: "Pearl Drop Bridal",
      price: "$729",
      description: "Bridal bangle with pearl drop highlights",
      image: "/per.webp",
      category: "Bridal",
      rating: 4.9,
      reviews: 54,
    },
    {
      name: "Soft Curve Minimal",
      price: "$229",
      description: "Curved minimal design for everyday chic",
      image: "/soft.webp",
      category: "Minimal",
      rating: 4.5,
      reviews: 32,
    },
    {
      name: "Temple Heritage Kada",
      price: "$899",
      description: "Temple-inspired motifs in rich gold finish",
      image: "/temp.webp",
      category: "Classic",
      rating: 4.9,
      reviews: 77,
    },
    {
      name: "Star Diamond Line",
      price: "$559",
      description: "Single line star-cut diamonds around the band",
      image: "/star.jpg",
      category: "Diamond",
      rating: 4.7,
      reviews: 48,
    },
    {
      name: "Royal Bridal Grandeur",
      price: "$999",
      description: "Statement bridal kada for grand occasions",
      image: "/regal.webp",
      category: "Bridal",
      rating: 4.3,
      reviews: 89,
    },
    {
      name: "Slim Everyday Pair",
      price: "$249",
      description: "Set of two slim everyday bangles",
      image: "/thin.webp",
      category: "Everyday",
      rating: 4.6,
      reviews: 46,
    },
    {
      name: "Engraved Heritage Band",
      price: "$379",
      description: "Engraved motifs with antique finish",
      image: "/eh.webp",
      category: "Classic",
      rating: 4.7,
      reviews: 42,
    },
    {
      name: "Petal Diamond Curve",
      price: "$689",
      description: "Curved band with petal diamond clusters",
      image: "/petel.webp",
      category: "Diamond",
      rating: 4.8,
      reviews: 53,
    },
    {
      name: "Layered Bridal Harmony",
      price: "$949",
      description: "Layered bridal bangle with intricate carving",
      image: "/har.webp",
      category: "Bridal",
      rating: 4.9,
      reviews: 61,
    },
    {
      name: "Soft Edge Minimal Kada",
      price: "$219",
      description: "Rounded edges for a soft, minimal look",
      image: "/ede.webp",
      category: "Minimal",
      rating: 4.4,
      reviews: 27,
    },
    {
      name: "Comfort Daily Kada",
      price: "$209",
      description: "Scratch-resistant everyday kada",
      image: "/comf.webp",
      category: "Everyday",
      rating: 4.0,
      reviews: 34,
    },
    {
      name: "Classic Round Kada",
      price: "$339",
      description: "Plain round kada with mirror polish",
      image: "/cla.webp",
      category: "Classic",
      rating: 4.2,
      reviews: 38,
    },
    {
      name: "Everyday Glow",
      price: "$259",
      description: "Subtle shine for office & daily wear",
      image: "/ever.webp",
      category: "Everyday",
      rating: 4.5,
      reviews: 31,
    },
    {
      name: "Modern Minimal Stack",
      price: "$279",
      description: "Stackable minimal pieces for layering",
      image: "/mod.webp",
      category: "Minimal",
      rating: 4.6,
      reviews: 29,
    },
  ]

  const categories: Category[] = ["All", "Classic", "Diamond", "Bridal", "Everyday", "Minimal"]

  const [selectedCategory, setSelectedCategory] = useState<Category>("All")
  const [currentSlide, setCurrentSlide] = useState(0)

  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [quantity, setQuantity] = useState<number>(1)
  const [orderSuccess, setOrderSuccess] = useState(false)

  // body scroll lock
  useEffect(() => {
    if (typeof document === "undefined") return
    if (checkoutProduct) {
      const original = document.body.style.overflow
      document.body.style.overflow = "hidden"
      return () => {
        document.body.style.overflow = original
      }
    }
  }, [checkoutProduct])

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.14 } },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 32, scale: 0.94 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.55, ease: "easeOut" as const },
    },
  }

  const renderStars = (rating: number) => {
    const rounded = Math.round(rating)
    return Array.from({ length: 5 }, (_, index) => {
      const starNumber = index + 1
      const isFilled = starNumber <= rounded
      return (
        <span key={starNumber} className={isFilled ? "text-yellow-400" : "text-zinc-600/60"}>
          ★
        </span>
      )
    })
  }

  const filteredProducts =
    selectedCategory === "All" ? products : products.filter((p) => p.category === selectedCategory)

  const slideSize = 4
  const totalSlides = Math.max(1, Math.ceil(filteredProducts.length / slideSize))

  const handlePrev = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  const handleNext = () => setCurrentSlide((prev) => (prev + 1) % totalSlides)

  const handleCategoryChange = (cat: Category) => {
    setSelectedCategory(cat)
    setCurrentSlide(0)
  }

  const startIndex = currentSlide * slideSize
  const visibleProducts = filteredProducts.slice(startIndex, startIndex + slideSize)

  const openCheckout = (product: Product) => {
    setCheckoutProduct(product)
    setSelectedSize(null)
    setQuantity(1)
    setOrderSuccess(false)
  }

  const closeCheckout = () => {
    setCheckoutProduct(null)
  }

  const getPriceValue = (price: string) => {
    const num = Number(price.replace(/[^0-9.]/g, ""))
    return isNaN(num) ? 0 : num
  }

  const sizeOptions = ["2.2", "2.4", "2.6", "2.8"]

  return (
    <section id="collection" className="py-32 bg-black relative overflow-hidden">
      {/* background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 left-[15%] w-[420px] h-[420px] bg-yellow-400/35 blur-3xl opacity-40" />
        <div className="absolute bottom-[-120px] right-[10%] w-[460px] h-[460px] bg-yellow-500/28 blur-3xl opacity-50" />
        <div className="absolute inset-0 opacity-[0.12] bg-[linear-gradient(120deg,rgba(148,163,184,0.16)_1px,transparent_1px)] bg-[length:160px_160px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" as const }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-black/70 px-3 py-1 text-[10px] tracking-[0.22em] uppercase text-yellow-200/80 mb-4">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.9)]" />
            Signature Collection
          </div>

          <motion.h2 className="text-5xl md:text-7xl font-bold text-white mb-4 text-balance">
            Our{" "}
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400 bg-clip-text text-transparent"
            >
              Collection
            </motion.span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto text-pretty"
          >
            From heirloom-inspired bridal sets to everyday minimal stacks, each bangle is crafted to sit beautifully on
            your wrist and shine in every light.
          </motion.p>
        </motion.div>

        {/* category selector */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat
            return (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={[
                  "px-5 py-2 rounded-full text-sm font-medium border transition-all duration-250 flex items-center gap-2",
                  isActive
                    ? "bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400 text-black border-yellow-400 shadow-[0_0_22px_rgba(250,204,21,0.60)] scale-105"
                    : "bg-black/40 text-gray-300 border-yellow-400/30 hover:border-yellow-400/80 hover:text-yellow-300",
                ].join(" ")}
              >
                <span
                  className={
                    isActive
                      ? "h-1.5 w-1.5 rounded-full bg-black"
                      : "h-1.5 w-1.5 rounded-full bg-yellow-400/60"
                  }
                />
                {cat}
              </button>
            )
          })}
        </motion.div>

        {/* slider info */}
        <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <span className="text-xs uppercase tracking-[0.2em] text-gray-500">Showing</span>
            <span className="text-yellow-300 font-semibold">{filteredProducts.length}</span>
            <span className="text-xs text-gray-400">designs</span>
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span>
              Slide{" "}
              <span className="text-yellow-300 font-semibold">
                {Math.min(currentSlide + 1, totalSlides)}
              </span>{" "}
              / {totalSlides}
            </span>
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                className="w-9 h-9 rounded-full border border-yellow-400/40 text-yellow-300 flex items-center justify-center text-sm hover:bg-yellow-400 hover:text-black transition disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-yellow-300"
                disabled={totalSlides <= 1 || filteredProducts.length === 0}
              >
                ‹
              </button>
              <button
                onClick={handleNext}
                className="w-9 h-9 rounded-full border border-yellow-400/40 text-yellow-300 flex items-center justify-center text-sm hover:bg-yellow-400 hover:text-black transition disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-yellow-300"
                disabled={totalSlides <= 1 || filteredProducts.length === 0}
              >
                ›
              </button>
            </div>
          </div>
        </div>

        {/* cards grid */}
        <motion.div
          key={`${selectedCategory}-${currentSlide}`}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {visibleProducts.map((product, i) => (
            <div key={product.name} className="flex flex-col">
              <motion.div variants={itemVariants} className="group cursor-pointer">
                <motion.div
                  whileHover={{ y: -14, scale: 1.02, rotateX: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="bg-gradient-to-br from-gray-900/95 to-black rounded-2xl overflow-hidden mb-5 border border-yellow-400/20 hover:border-yellow-400/70 transition-colors duration-300 shadow-[0_22px_40px_rgba(0,0,0,0.9)] max-w-xs mx-auto md:max-w-none"
                >
                  <div className="relative w-full h-52 md:h-64 overflow-hidden">
                    <motion.img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-contain md:object-cover"
                      whileHover={{ scale: 1.12 }}
                      transition={{ duration: 0.5 }}
                    />

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute inset-0 bg-black/25 flex items-center justify-center"
                    >
                      <motion.span
                        initial={{ scale: 0.7, opacity: 0 }}
                        whileHover={{ scale: 1, opacity: 1 }}
                        className="text-yellow-300 font-semibold text-lg tracking-wide"
                      >
                        View Details
                      </motion.span>
                    </motion.div>

                    <div className="absolute top-3 left-3">
                      <span className="rounded-full bg-black/70 border border-yellow-400/60 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-yellow-100">
                        {product.category}
                      </span>
                    </div>
                  </div>
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 + 0.1 }}
                  className="text-lg md:text-xl font-semibold text-white mb-1 group-hover:text-yellow-400 transition-colors"
                >
                  {product.name}
                </motion.h3>

                <div className="flex items-center gap-2 mb-2">
                  <div className="flex text-xs leading-none">{renderStars(product.rating)}</div>
                  <span className="text-[11px] text-gray-400">
                    {product.rating.toFixed(1)} · {product.reviews}+ reviews
                  </span>
                </div>

                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>

                <div className="flex justify-between items-center">
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 + 0.18 }}
                    className="text-yellow-400 font-bold text-lg"
                  >
                    {product.price}
                  </motion.span>
                  <motion.button
                    whileHover={{
                      scale: 1.08,
                      backgroundColor: "#fde047",
                      boxShadow: "0 0 18px rgba(250, 204, 21, 0.7)",
                    }}
                    whileTap={{ scale: 0.92 }}
                    className="bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400 hover:bg-yellow-300 text-black px-5 py-2 rounded-lg font-semibold transition text-xs md:text-sm shadow-md"
                    onClick={() => openCheckout(product)}
                  >
                    Buy Now
                  </motion.button>
                </div>
              </motion.div>

              <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-yellow-500/60 to-transparent opacity-70 block md:hidden" />
            </div>
          ))}

          {visibleProducts.length === 0 && (
            <div className="col-span-full text-center text-gray-500 py-10">
              No designs available in this category yet.
            </div>
          )}
        </motion.div>
      </div>

      {/* CHECKOUT MODAL – VERTICAL CARD WITH SCROLL */}
      {checkoutProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
        >
          <motion.div
            initial={{ y: 40, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            className="relative max-w-lg w-full max-h-[90vh] bg-zinc-950/95 border border-yellow-400/30 rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col"
          >
            {/* close */}
            <button
              onClick={closeCheckout}
              className="absolute right-4 top-4 text-zinc-400 hover:text-white text-xl z-10"
              aria-label="Close checkout"
            >
              ×
            </button>

            {!orderSuccess ? (
              <div className="pt-10 pb-5 px-5 md:px-6 overflow-y-auto">
                {/* heading */}
                <div className="mb-4">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-yellow-400/90 mb-1">
                    Checkout
                  </div>
                  <h3 className="text-white text-lg font-semibold">
                    Complete your order
                  </h3>
                </div>

                {/* product summary */}
                <div className="flex gap-4 items-start mb-4">
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-yellow-400/40 bg-black/60 shrink-0">
                    <img
                      src={checkoutProduct.image}
                      alt={checkoutProduct.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold text-sm md:text-base mb-1">
                      {checkoutProduct.name}
                    </h4>
                    <p className="text-xs text-gray-400 mb-2 line-clamp-2">
                      {checkoutProduct.description}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-300">
                      <span className="text-yellow-300 font-semibold">
                        {checkoutProduct.price}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-gray-500" />
                      <span>{checkoutProduct.category}</span>
                    </div>
                  </div>
                </div>

                {/* size selector */}
                <div className="mb-4">
                  <div className="text-[11px] text-gray-400 mb-1">Bangle Size</div>
                  <div className="flex flex-wrap gap-2">
                    {sizeOptions.map((size) => {
                      const active = selectedSize === size
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={[
                            "px-3 py-1 rounded-full border text-[11px] transition",
                            active
                              ? "bg-yellow-400 text-black border-yellow-400 shadow-[0_0_14px_rgba(250,204,21,0.7)]"
                              : "border-yellow-400/40 text-yellow-100 hover:bg-yellow-400/10",
                          ].join(" ")}
                        >
                          {size}
                        </button>
                      )
                    })}
                  </div>
                  {!selectedSize && (
                    <p className="mt-1 text-[10px] text-red-400">
                      Please select a size.
                    </p>
                  )}
                </div>

                {/* quantity */}
                <div className="mb-4">
                  <div className="text-[11px] text-gray-400 mb-1">Quantity</div>
                  <div className="inline-flex items-center rounded-full border border-zinc-700 bg-black/60 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3 py-1 text-sm text-gray-300 hover:bg-zinc-800"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min={1}
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, Number(e.target.value) || 1))
                      }
                      className="w-12 text-center text-xs bg-transparent border-x border-zinc-700 text-white outline-none appearance-none"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-3 py-1 text-sm text-gray-300 hover:bg-zinc-800"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* price summary */}
                <div className="mb-5 space-y-1 text-xs text-gray-300 border border-yellow-400/20 rounded-xl p-3 bg-black/40">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>
                      $
                      {(
                        getPriceValue(checkoutProduct.price) * quantity
                      ).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Shipping</span>
                    <span>Calculated at checkout</span>
                  </div>
                  <div className="flex justify-between font-semibold text-sm text-yellow-300 pt-2 border-t border-yellow-400/20 mt-1">
                    <span>Total</span>
                    <span>
                      $
                      {(
                        getPriceValue(checkoutProduct.price) * quantity
                      ).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* shipping form */}
                <div className="mb-3">
                  <h4 className="text-white font-semibold text-sm mb-1">
                    Shipping Details
                  </h4>
                  <p className="text-[11px] text-gray-500 mb-2">
                    Please enter your details to complete the order.
                  </p>
                </div>

                <form
                  className="space-y-3 text-sm"
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (!selectedSize) {
                      alert("Please select a bangle size.")
                      return
                    }
                    if (quantity < 1) {
                      alert("Quantity must be at least 1.")
                      return
                    }
                    setOrderSuccess(true)
                  }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-gray-400 mb-1">
                        Full Name
                      </label>
                      <input
                        className="w-full rounded-lg bg-black/60 border border-zinc-700 px-3 py-2 text-xs text-white outline-none focus:border-yellow-400"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-400 mb-1">
                        Phone Number
                      </label>
                      <input
                        className="w-full rounded-lg bg-black/60 border border-zinc-700 px-3 py-2 text-xs text-white outline-none focus:border-yellow-400"
                        placeholder="+91-"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">
                      Address
                    </label>
                    <textarea
                      className="w-full rounded-lg bg-black/60 border border-zinc-700 px-3 py-2 text-xs text-white outline-none focus:border-yellow-400 resize-none"
                      rows={3}
                      placeholder="House no, street, area"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs text-gray-400 mb-1">
                        City
                      </label>
                      <input
                        className="w-full rounded-lg bg-black/60 border border-zinc-700 px-3 py-2 text-xs text-white outline-none focus:border-yellow-400"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-400 mb-1">
                        State
                      </label>
                      <input
                        className="w-full rounded-lg bg-black/60 border border-zinc-700 px-3 py-2 text-xs text-white outline-none focus:border-yellow-400"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-400 mb-1">
                        Pincode
                      </label>
                      <input
                        className="w-full rounded-lg bg-black/60 border border-zinc-700 px-3 py-2 text-xs text-white outline-none focus:border-yellow-400"
                        required
                      />
                    </div>
                  </div>

                  {/* payment */}
                  <div className="pt-2 border-t border-zinc-800 mt-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-300 font-medium">
                        Payment Method
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/15 text-red-300 border border-red-500/40">
                        COD not available
                      </span>
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-xs text-gray-300">
                        <input
                          type="radio"
                          name="payment"
                          defaultChecked
                          className="accent-yellow-400"
                        />
                        <span>UPI / Netbanking / Card (Online Payment)</span>
                      </label>

                      <label className="flex items-center gap-2 text-xs text-gray-500 line-through cursor-not-allowed">
                        <input
                          type="radio"
                          name="payment"
                          disabled
                          className="accent-yellow-400"
                        />
                        <span>Cash on Delivery</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row gap-3 pt-3">
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400 hover:bg-yellow-300 text-black text-xs md:text-sm font-semibold px-4 py-2.5 rounded-lg shadow-[0_0_18px_rgba(250,204,21,0.5)] transition"
                    >
                      Place Order
                    </button>
                    <button
                      type="button"
                      onClick={closeCheckout}
                      className="text-xs md:text-sm px-4 py-2.5 rounded-lg border border-zinc-700 text-gray-300 hover:bg-zinc-900/70 transition"
                    >
                      Cancel
                    </button>
                  </div>

                  <p className="text-[10px] text-gray-500 pt-1 pb-1">
                    This is a demo checkout UI. Connect your payment gateway & order system to
                    process real orders.
                  </p>
                </form>
              </div>
            ) : (
              // ORDER CONFIRMED
              <div className="pt-10 pb-6 px-6 flex flex-col items-center text-center gap-4 overflow-y-auto max-h-[90vh]">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-400/60 mb-1">
                  <span className="text-2xl text-emerald-400">✔</span>
                </div>
                <h3 className="text-white text-lg md:text-xl font-semibold">
                  Order Confirmed
                </h3>
                <p className="text-xs md:text-sm text-gray-400 max-w-md">
                  Thank you for your purchase. A confirmation message will be shared with you
                  shortly with further details.
                </p>

                <div className="w-full max-w-md mt-2 rounded-2xl border border-yellow-400/30 bg-black/70 p-4 flex gap-3 text-left">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-yellow-400/40 bg-black/60 shrink-0">
                    <img
                      src={checkoutProduct.image}
                      alt={checkoutProduct.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm text-white font-semibold mb-1">
                      {checkoutProduct.name}
                    </h4>
                    <p className="text-[11px] text-gray-400 mb-1">
                      Size:{" "}
                      <span className="text-yellow-300 font-medium">{selectedSize}</span> · Qty:{" "}
                      <span className="text-yellow-300 font-medium">{quantity}</span>
                    </p>
                    <p className="text-xs text-gray-300">
                      Total:{" "}
                      <span className="text-yellow-300 font-semibold">
                        $
                        {(
                          getPriceValue(checkoutProduct.price) * quantity
                        ).toFixed(2)}
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={closeCheckout}
                  className="mt-3 text-xs md:text-sm px-5 py-2.5 rounded-lg bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400 hover:bg-yellow-300 text-black font-semibold shadow-[0_0_18px_rgba(250,204,21,0.5)] transition"
                >
                  Back to Collection
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
