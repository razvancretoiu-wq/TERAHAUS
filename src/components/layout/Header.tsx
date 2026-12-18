
"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"

const categories = [
  {
    title: "Riflaje exterior",
    image: "/images/categories/riflaje-exterior.webp",
    href: "/produse?cat=riflaje-exterior",
  },
  {
    title: "Riflaje interior",
    image: "/images/categories/riflaje-interior.webp",
    href: "/produse?cat=riflaje-interior",
  },
  {
    title: "Deck WPC",
    image: "/images/categories/deck-wpc.webp",
    href: "/produse?cat=deck",
  },
  {
    title: "Piatră flexibilă",
    image: "/images/categories/piatra-flexibila.webp",
    href: "/produse?cat=piatra-flexibila",
  },
  {
    title: "Accesorii",
    image: "/images/categories/accesorii.webp",
    href: "/produse?cat=accesorii",
  },
]

const whatsapp =
  "https://wa.me/40727608654?text=Bun%C4%83!%20A%C8%99%20dori%20o%20ofert%C4%83%20pentru%20produsele%20TERAHAUS."

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileCollections, setMobileCollections] = useState(false)

  const pathname = usePathname()

  const closeMenus = () => {
    setOpen(false)
    setMegaOpen(false)
    setMobileCollections(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)

    onScroll()

    window.addEventListener("scroll", onScroll, {
      passive: true,
    })

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setMegaOpen(false)
    setMobileCollections(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = "hidden"

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        setMegaOpen(false)
        setMobileCollections(false)
      }
    }

    window.addEventListener("keydown", onKeyDown)

    return () =>
      window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false)
        setMobileCollections(false)
      } else {
        setMegaOpen(false)
      }
    }

    window.addEventListener("resize", onResize)

    return () =>
      window.removeEventListener("resize", onResize)
  }, [])

  return (
    <>
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className={`fixed top-0 left-0 w-full z-50 bg-white text-[#242424] transition-shadow duration-300 ${
          scrolled || megaOpen
            ? "shadow-[0_2px_15px_rgba(0,0,0,0.06)]"
            : ""
        }`}
      >
        {/* Header principal */}
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-16 xl:px-20">

          <div className="h-[68px] lg:h-[84px] flex items-center justify-between gap-6">

            {/* Logo tipografic */}
            <Link
              href="/"
              onClick={closeMenus}
              aria-label="TERAHAUS - Acasă"
              className="shrink-0 text-[25px] sm:text-[28px] lg:text-[30px] font-semibold tracking-[-0.055em] leading-none"
            >
              TERAHAUS
            </Link>

            {/* Navigare desktop */}
            <nav
              aria-label="Navigare principală"
              className="hidden lg:flex items-center gap-7 xl:gap-10 h-full text-[13px] font-medium"
            >

              <Link
                href="/"
                onMouseEnter={() => setMegaOpen(false)}
                className={`hover:text-[#A65A25] transition-colors ${
                  pathname === "/" ? "text-[#A65A25]" : ""
                }`}
              >
                Acasă
              </Link>

              {/* Declansator mega-menu */}
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-controls="desktop-collections"
                onMouseEnter={() => setMegaOpen(true)}
                onClick={() => setMegaOpen(!megaOpen)}
                className={`flex items-center gap-2 h-full transition-colors ${
                  megaOpen || pathname.startsWith("/produse")
                    ? "text-[#A65A25]"
                    : "hover:text-[#A65A25]"
                }`}
              >
                Colecții

                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className={`transition-transform duration-300 ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              <Link
                href="/despre"
                onMouseEnter={() => setMegaOpen(false)}
                className={`hover:text-[#A65A25] transition-colors ${
                  pathname === "/despre" ? "text-[#A65A25]" : ""
                }`}
              >
                Despre noi
              </Link>

              <Link
                href="/contact"
                onMouseEnter={() => setMegaOpen(false)}
                className={`hover:text-[#A65A25] transition-colors ${
                  pathname === "/contact" ? "text-[#A65A25]" : ""
                }`}
              >
                Contact
              </Link>

            </nav>

            {/* Buton oferta desktop */}
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setMegaOpen(false)}
              className="hidden lg:inline-flex items-center gap-6 bg-[#242424] text-white px-5 xl:px-6 py-3.5 text-xs font-medium hover:bg-[#C8732D] transition-colors duration-300"
            >
              Solicită ofertă
              <span aria-hidden="true" className="text-base">
                ↗
              </span>
            </a>

            {/* Buton meniu mobil */}
            <button
              type="button"
              aria-label="Deschide meniul"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
              className="lg:hidden flex items-center justify-center w-11 h-11"
            >
              <div className="flex flex-col items-end gap-[6px]">
                <span className="block w-7 h-[1.5px] bg-[#242424]" />
                <span className="block w-5 h-[1.5px] bg-[#242424]" />
              </div>
            </button>

          </div>

        </div>

        {/* Mega-menu desktop */}
        {megaOpen && (
          <div
            id="desktop-collections"
            className="hidden lg:block absolute top-full left-0 w-full bg-[#F8F7F4] border-t border-neutral-200 shadow-xl"
          >

            <div className="max-w-[1440px] mx-auto px-16 xl:px-20 py-8">

              <div className="flex items-center justify-between mb-6">

                <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  Explorează colecțiile TERAHAUS
                </p>

                <Link
                  href="/produse"
                  onClick={closeMenus}
                  className="text-sm font-medium hover:text-[#A65A25] transition-colors"
                >
                  Toate produsele ↗
                </Link>

              </div>

              <div className="grid grid-cols-5 gap-5">

                {categories.map((category) => (
                  <Link
                    key={category.title}
                    href={category.href}
                    onClick={closeMenus}
                    className="group"
                  >

                    <div className="relative aspect-[5/4] overflow-hidden bg-[#EAE5DE]">

                      <Image
                        src={category.image}
                        alt={category.title}
                        fill
                        sizes="20vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                    </div>

                    <div className="flex items-center justify-between gap-2 pt-4">

                      <span className="text-sm font-medium group-hover:text-[#A65A25] transition-colors">
                        {category.title}
                      </span>

                      <span
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      >
                        ↗
                      </span>

                    </div>

                  </Link>
                ))}

              </div>

            </div>

          </div>
        )}

      </header>

      {/* Fundal mega-menu */}
      {megaOpen && (
        <div
          onClick={() => setMegaOpen(false)}
          className="hidden lg:block fixed inset-0 z-40 bg-black/25"
          aria-hidden="true"
        />
      )}

      {/* Meniu mobil fullscreen */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[100] lg:hidden bg-[#F8F7F4] text-[#242424] flex flex-col"
        >

          {/* Header meniu mobil */}
          <div className="shrink-0 h-[68px] px-5 sm:px-8 flex items-center justify-between border-b border-neutral-200">

            <Link
              href="/"
              onClick={closeMenus}
              className="text-[25px] sm:text-[28px] font-semibold tracking-[-0.055em] leading-none"
            >
              TERAHAUS
            </Link>

            <button
              type="button"
              aria-label="Închide meniul"
              onClick={closeMenus}
              className="relative w-11 h-11 flex items-center justify-center"
            >
              <span className="absolute w-7 h-[1.5px] bg-[#242424] rotate-45" />
              <span className="absolute w-7 h-[1.5px] bg-[#242424] -rotate-45" />
            </button>

          </div>

          {/* Continut meniu mobil */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-6 sm:px-8 py-8">

            <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-6">
              Navigare
            </p>

            <nav
              aria-label="Navigare mobilă"
              className="flex flex-col"
            >

              <Link
                href="/"
                onClick={closeMenus}
                className="text-[18px] font-medium tracking-tight py-3 border-b border-neutral-200"
              >
                Acasă
              </Link>

              <button
                type="button"
                aria-expanded={mobileCollections}
                aria-controls="mobile-collections"
                onClick={() =>
                  setMobileCollections(!mobileCollections)
                }
                className="flex items-center justify-between text-[18px] font-medium tracking-tight py-3 border-b border-neutral-200 text-left"
              >
                Colecții

                <span className="text-2xl font-light">
                  {mobileCollections ? "−" : "+"}
                </span>
              </button>

              {/* Categorii expandabile pe mobil */}
              {mobileCollections && (
                <div
                  id="mobile-collections"
                  className="py-5"
                >

                  <div className="grid grid-cols-2 gap-4">

                    {categories.map((category) => (
                      <Link
                        key={category.title}
                        href={category.href}
                        onClick={closeMenus}
                      >

                        <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE5DE]">

                          <Image
                            src={category.image}
                            alt={category.title}
                            fill
                            sizes="50vw"
                            className="object-cover"
                          />

                        </div>

                        <div className="flex items-center justify-between gap-2 pt-2">

                          <span className="text-xs font-medium">
                            {category.title}
                          </span>

                          <span aria-hidden="true">↗</span>

                        </div>

                      </Link>
                    ))}

                  </div>

                  <Link
                    href="/produse"
                    onClick={closeMenus}
                    className="flex items-center justify-between border border-neutral-400 px-4 py-3 mt-6 text-sm font-medium"
                  >
                    Toate produsele
                    <span aria-hidden="true">↗</span>
                  </Link>

                </div>
              )}

              <Link
                href="/despre"
                onClick={closeMenus}
                className="text-[18px] font-medium tracking-tight py-3 border-b border-neutral-200"
              >
                Despre noi
              </Link>

              <Link
                href="/contact"
                onClick={closeMenus}
                className="text-[18px] font-medium tracking-tight py-3 border-b border-neutral-200"
              >
                Contact
              </Link>

            </nav>

            <div className="mt-10">

              <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-4">
                Ai un proiect în minte?
              </p>

              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenus}
                className="flex items-center justify-between bg-[#242424] text-white px-5 py-4 text-sm font-medium"
              >
                Solicită ofertă
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="tel:+40727608654"
                className="block text-sm text-neutral-600 mt-5"
              >
                +40 727 608 654
              </a>

            </div>

          </div>

          <div className="shrink-0 px-6 py-5 border-t border-neutral-200">
            <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              Designed for modern living
            </p>
          </div>

        </div>
      )}
    </>
  )
}
