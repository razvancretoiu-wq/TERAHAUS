
"use client"

import Image from "next/image"
import { useState, useEffect } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react"

type ProductGalleryProps = {
  images: string[]
  title: string
  badge?: string
}

export default function ProductGallery({
  images,
  title,
  badge,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoomOpen, setZoomOpen] = useState(false)

  const total = images.length

  function previous() {
    setActiveIndex((index) => (index - 1 + total) % total)
  }

  function next() {
    setActiveIndex((index) => (index + 1) % total)
  }

  useEffect(() => {
    if (!zoomOpen) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = "hidden"

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setZoomOpen(false)
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex(
          (index) => (index - 1 + total) % total
        )
      }

      if (event.key === "ArrowRight") {
        setActiveIndex(
          (index) => (index + 1) % total
        )
      }
    }

    window.addEventListener("keydown", handleKey)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKey)
    }
  }, [zoomOpen, total])

  if (!total) return null

  return (
    <div className="min-w-0">

      {/* Imagine principala */}
      <div className="relative aspect-square bg-white overflow-hidden">

        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label="Mărește imaginea produsului"
          className="absolute inset-0 w-full h-full cursor-zoom-in"
        >
          <Image
            src={images[activeIndex]}
            alt={`${title} - imagine ${activeIndex + 1}`}
            fill
            priority={activeIndex === 0}
            sizes="(max-width: 1023px) 100vw, 55vw"
            className="object-contain"
          />
        </button>

        {badge && (
          <span className="absolute left-4 top-4 bg-[#242424] text-white px-3 py-2 text-[10px] uppercase tracking-wider pointer-events-none">
            {badge}
          </span>
        )}

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={previous}
              aria-label="Imaginea anterioară"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-[#F8F7F4] border border-[#DEDAD4] rounded-full hover:bg-[#242424] hover:text-white transition-colors"
            >
              <ChevronLeft size={20} strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Imaginea următoare"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-[#F8F7F4] border border-[#DEDAD4] rounded-full hover:bg-[#242424] hover:text-white transition-colors"
            >
              <ChevronRight size={20} strokeWidth={1.5} />
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label="Deschide imaginea pe tot ecranul"
          className="absolute bottom-4 right-4 w-10 h-10 flex items-center justify-center bg-[#F8F7F4] border border-[#DEDAD4] hover:bg-[#242424] hover:text-white transition-colors"
        >
          <Maximize2 size={17} strokeWidth={1.5} />
        </button>

        <span className="absolute bottom-4 left-4 bg-white/90 px-3 py-2 text-xs text-neutral-500">
          {activeIndex + 1} / {total}
        </span>

      </div>

      {/* Miniaturi */}
      {total > 1 && (
        <div className="flex gap-3 mt-4 overflow-x-auto pb-2">

          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Afișează imaginea ${index + 1}`}
              aria-pressed={index === activeIndex}
              className={`relative aspect-square w-[76px] md:w-[100px] shrink-0 overflow-hidden bg-white border-2 transition-colors ${
                activeIndex === index
                  ? "border-[#C8732D]"
                  : "border-transparent hover:border-[#DEDAD4]"
              }`}
            >
              <Image
                src={image}
                alt={`${title} - miniatură ${index + 1}`}
                fill
                sizes="100px"
                className="object-contain"
              />
            </button>
          ))}

        </div>
      )}

      {/* Galerie pe tot ecranul */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Galerie imagini produs"
          className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center"
          onClick={() => setZoomOpen(false)}
        >

          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Închide galeria"
            className="absolute top-5 right-5 z-20 w-12 h-12 flex items-center justify-center bg-white text-black rounded-full"
          >
            <X size={24} strokeWidth={1.5} />
          </button>

          <div
            className="relative w-full h-[80dvh] max-w-[1400px] mx-4 md:mx-16"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={images[activeIndex]}
              alt={`${title} - imagine mărită`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  previous()
                }}
                aria-label="Imaginea anterioară"
                className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-white text-black rounded-full"
              >
                <ChevronLeft size={22} />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  next()
                }}
                aria-label="Imaginea următoare"
                className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-white text-black rounded-full"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <div className="absolute bottom-6 left-0 right-0 text-center text-white text-sm pointer-events-none">
            {activeIndex + 1} / {total}
          </div>

        </div>
      )}

    </div>
  )
}
