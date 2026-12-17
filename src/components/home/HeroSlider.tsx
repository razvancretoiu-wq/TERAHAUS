
"use client"

import { motion, useReducedMotion } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function HeroSlider() {
  const reduceMotion = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)

  const [videoReady, setVideoReady] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [videoError, setVideoError] = useState(false)

  useEffect(() => {
    const video = videoRef.current

    if (!video || reduceMotion !== false) return

    video.play().catch(() => {
      setIsPlaying(false)
    })
  }, [reduceMotion])

  async function toggleVideo() {
    const video = videoRef.current

    if (!video) return

    if (video.paused) {
      try {
        await video.play()
      } catch {
        setIsPlaying(false)
      }
    } else {
      video.pause()
    }
  }

  return (
    <section className="relative isolate w-full min-h-[600px] h-[82svh] md:h-[86vh] md:min-h-[650px] max-h-[1000px] flex items-center overflow-hidden bg-[#242424] text-white">

      {/* Imagine de rezerva */}
      <Image
        src="/images/homepage.webp"
        alt="Casa moderna cu riflaje WPC, deck si piatra flexibila TERAHAUS"
        fill
        sizes="100vw"
        className="object-cover object-[65%_center] md:object-center"
        priority
      />

      {/* Fundal video */}
      {reduceMotion === false && !videoError && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onPlaying={() => {
            setVideoReady(true)
            setIsPlaying(true)
          }}
          onPause={() => setIsPlaying(false)}
          onError={() => {
            setVideoError(true)
            setVideoReady(false)
            setIsPlaying(false)
          }}
          className={`absolute inset-0 w-full h-full object-cover object-[65%_center] md:object-center transition-opacity duration-1000 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <source
            src="/videos/homepage.mp4"
            type="video/mp4"
            onError={() => {
              setVideoError(true)
              setVideoReady(false)
              setIsPlaying(false)
            }}
          />
        </video>
      )}

      {/* Gradient desktop */}
      <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-black/75 via-black/30 to-transparent pointer-events-none" />

      {/* Gradient mobil */}
      <div className="absolute inset-0 md:hidden bg-gradient-to-t from-black/85 via-black/35 to-black/10 pointer-events-none" />

      {/* Gradient inferior */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent pointer-events-none" />

      {/* Continut */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 pt-20 md:pt-0">

        <div className="max-w-[850px]">

          {/* Supratitlu */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-8 md:w-12 h-px bg-[#C8732D]" />

            <span className="text-[9px] sm:text-[11px] md:text-xs font-medium uppercase tracking-[0.22em] text-white/85">
              Materiale · Design · Arhitectură
            </span>
          </motion.div>

          {/* Titlu principal */}
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[42px] sm:text-[54px] md:text-[64px] lg:text-[76px] xl:text-[86px] font-medium leading-[1.08] tracking-[-0.045em] mb-6"
          >
            Arhitectura începe
            <br />
            cu detaliile.
          </motion.h1>

          {/* Descriere */}
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-[540px] text-sm sm:text-base md:text-lg font-light leading-relaxed text-white/85 mb-9"
          >
            Riflaje, deck WPC și piatră flexibilă.
            Materiale premium pentru spații interioare
            și exterioare contemporane.
          </motion.p>

          {/* Butoane */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto"
          >

            <Link
              href="/produse"
              className="group inline-flex items-center justify-between gap-8 bg-white text-[#242424] hover:bg-[#C8732D] hover:text-white transition-colors duration-300 px-6 md:px-8 py-4 text-sm font-medium"
            >
              Descoperă colecțiile

              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </Link>

            <a
              href="https://wa.me/40727608654?text=Bun%C4%83!%20A%C8%99%20dori%20o%20ofert%C4%83%20pentru%20produsele%20TERAHAUS."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-white/60 bg-white/5 hover:bg-white hover:text-[#242424] backdrop-blur-sm transition-colors duration-300 px-6 md:px-8 py-4 text-sm font-medium"
            >
              Solicită ofertă
            </a>

          </motion.div>

        </div>

      </div>

      {/* Indicator scroll */}
      <a
        href="#colectii"
        className="absolute bottom-7 md:bottom-9 left-6 sm:left-10 lg:left-16 xl:left-20 z-20 hidden md:flex items-center gap-4 text-white/75 hover:text-white transition-colors"
      >
        <span className="flex items-center justify-center w-10 h-10 border border-white/40 rounded-full text-xl">
          ↓
        </span>

        <span className="text-[10px] uppercase tracking-[0.2em]">
          Descoperă universul TERAHAUS
        </span>
      </a>

      {/* Control video si semnatura brand */}
      <div className="absolute bottom-6 md:bottom-9 right-6 sm:right-10 lg:right-16 xl:right-20 z-20 flex items-center gap-5">

        <span className="hidden lg:block text-[10px] uppercase tracking-[0.3em] text-white/65">
          Designed for modern living
        </span>

        {reduceMotion === false && !videoError && (
          <button
            type="button"
            onClick={toggleVideo}
            aria-label={
              isPlaying
                ? "Oprește videoclipul"
                : "Redă videoclipul"
            }
            className="flex items-center justify-center w-11 h-11 border border-white/40 rounded-full bg-black/15 backdrop-blur-sm text-white/90 hover:bg-white hover:text-[#242424] transition-colors duration-300"
          >
            {isPlaying ? (
              <Pause size={17} strokeWidth={1.5} />
            ) : (
              <Play size={17} strokeWidth={1.5} />
            )}
          </button>
        )}

      </div>

    </section>
  )
}
