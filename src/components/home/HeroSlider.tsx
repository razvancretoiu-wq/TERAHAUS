"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

export default function HeroSlider() {
  return (
    <section className="relative w-full h-[75svh] md:h-[85vh] min-h-[500px] flex items-center overflow-hidden bg-black text-white">

      <Image
        src="/images/homepage.webp"
        alt="Casă modernă cu riflaje exterior WPC, deck WPC și piatră flexibilă TERAHAUS"
        fill
        sizes="100vw"
        className="object-cover object-[65%_center] md:object-center"
        priority
      />

      {/* Gradient pentru lizibilitatea textului */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />

      {/* Gradient suplimentar pentru mobil */}
      <div className="absolute inset-0 bg-black/15 md:hidden" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-12">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="heading-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 leading-tight max-w-4xl"
        >
          Finisaje premium
          <br className="hidden sm:block" />
          {" "}pentru spații care arată impecabil
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-base md:text-xl text-white/90 mb-8 max-w-xl leading-relaxed"
        >
          Riflaje, deck WPC, piatră flexibilă și soluții complete
          pentru interior și exterior.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="flex gap-3 flex-wrap"
        >
          <Link
            href="/produse"
            className="bg-[#C8732D] hover:bg-[#B96524] transition-colors duration-300 text-white px-7 py-3 rounded-full text-sm uppercase tracking-wider"
          >
            Vezi produsele
          </Link>

          <a
            href="https://wa.me/40727608654?text=Bun%C4%83!%20A%C8%99%20dori%20o%20ofert%C4%83%20pentru%20produse%20WPC."
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-colors duration-300 text-white px-7 py-3 rounded-full text-sm uppercase tracking-wider border border-white/30"
          >
            Cere ofertă
          </a>
        </motion.div>

      </div>
    </section>
  )
}