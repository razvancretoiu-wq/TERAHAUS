
"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"

const categories = [
  {
    number: "01",
    label: "Exterior",
    title: "Riflaje exterior",
    description: "Fațade cu personalitate.",
    image: "/images/categories/riflaje-exterior.webp",
    href: "/produse?cat=riflaje-exterior",
  },
  {
    number: "02",
    label: "Interior",
    title: "Riflaje interior",
    description: "Textură și eleganță.",
    image: "/images/categories/riflaje-interior.webp",
    href: "/produse?cat=riflaje-interior",
  },
  {
    number: "03",
    label: "Terase",
    title: "Deck WPC",
    description: "Confort în aer liber.",
    image: "/images/categories/deck-wpc.webp",
    href: "/produse?cat=deck",
  },
  {
    number: "04",
    label: "Suprafețe",
    title: "Piatră flexibilă",
    description: "Frumusețea texturilor naturale.",
    image: "/images/categories/piatra-flexibila.webp",
    href: "/produse?cat=piatra-flexibila",
  },
]

const ease = [0.22, 1, 0.36, 1] as const

export default function CategoryGrid() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="colectii"
      className="w-full scroll-mt-24 bg-[#F8F7F4] text-[#242424] py-14 md:py-20 lg:py-28 overflow-hidden"
    >

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-16 xl:px-20">

        {/* Titlul sectiunii */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.85,
            ease,
          }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8 md:mb-12"
        >

          <div>

            <div className="flex items-center gap-3 mb-5">

              <motion.span
                initial={reduceMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.8,
                  ease,
                }}
                className="w-8 h-px bg-[#C8732D] origin-left"
              />

              <span className="text-[10px] md:text-xs font-medium uppercase tracking-[0.2em] text-[#A65A25]">
                01 — Colecții TERAHAUS
              </span>

            </div>

            <h2 className="text-[32px] sm:text-[42px] lg:text-[54px] font-medium leading-[1.12] tracking-[-0.04em] max-w-[750px]">
              Materiale care
              <br className="hidden sm:block" />
              {" "}definesc spațiul.
            </h2>

            <p className="mt-4 text-sm md:text-base text-neutral-500 leading-relaxed">
              Design contemporan. Materiale durabile.
            </p>

          </div>

          <Link
            href="/produse"
            className="hidden lg:inline-flex items-center gap-6 border-b border-neutral-400 pb-2 text-sm font-medium hover:text-[#C8732D] hover:border-[#C8732D] transition-colors"
          >
            Toate produsele
            <span aria-hidden="true">↗</span>
          </Link>

        </motion.div>

        {/* Cele patru categorii principale */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-7 sm:gap-x-5 lg:gap-6">

          {categories.map((category, index) => (

            <motion.div
              key={category.title}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 35 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.85,
                delay: reduceMotion ? 0 : index * 0.1,
                ease,
              }}
              className="min-w-0"
            >

              <Link
                href={category.href}
                className="group block"
              >

                {/* Imagine categorie */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE5DE]">

                  <motion.div
                    initial={
                      reduceMotion
                        ? false
                        : { scale: 1.08 }
                    }
                    whileInView={{ scale: 1 }}
                    viewport={{
                      once: true,
                      amount: 0.15,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 1.4,
                      delay: reduceMotion ? 0 : index * 0.1,
                      ease,
                    }}
                    className="absolute inset-0"
                  >

                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      sizes="(max-width: 1023px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />

                  </motion.div>

                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />

                  {/* Sageata peste imagine */}
                  <div className="absolute right-3 bottom-3 md:right-4 md:bottom-4 w-9 h-9 md:w-12 md:h-12 flex items-center justify-center bg-white text-[#242424] rounded-full transition-all duration-300 group-hover:bg-[#242424] group-hover:text-white">

                    <span
                      aria-hidden="true"
                      className="text-lg md:text-xl transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>

                  </div>

                </div>

                {/* Informatii categorie */}
                <motion.div
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 12 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{
                    once: true,
                    amount: 0.1,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.65,
                    delay: reduceMotion ? 0 : 0.12,
                    ease,
                  }}
                  className="pt-4 md:pt-5"
                >

                  <p className="text-[9px] md:text-[10px] uppercase tracking-[0.16em] text-neutral-500 mb-2">
                    {category.number} / {category.label}
                  </p>

                  <h3 className="text-[15px] sm:text-lg lg:text-xl font-medium tracking-tight group-hover:text-[#A65A25] transition-colors">
                    {category.title}
                  </h3>

                  <p className="hidden sm:block mt-2 text-xs lg:text-sm text-neutral-500 leading-relaxed">
                    {category.description}
                  </p>

                </motion.div>

              </Link>

            </motion.div>

          ))}

        </div>

        {/* Banner separat pentru accesorii */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 40 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.95,
            ease,
          }}
          className="mt-10 md:mt-14 lg:mt-16"
        >

          <Link
            href="/produse?cat=accesorii"
            className="group grid grid-cols-1 md:grid-cols-2 bg-[#EAE5DE] overflow-hidden"
          >

            {/* Text accesorii */}
            <div className="order-2 md:order-1 flex flex-col justify-center p-6 sm:p-10 lg:p-14">

              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.85,
                  delay: reduceMotion ? 0 : 0.15,
                  ease,
                }}
              >

                <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-4">
                  05 / Accesorii
                </p>

                <h3 className="text-[28px] sm:text-4xl lg:text-[44px] font-medium leading-[1.15] tracking-[-0.035em]">
                  Detaliile fac
                  <br />
                  diferența.
                </h3>

                <p className="text-sm md:text-base text-neutral-600 mt-4 max-w-sm leading-relaxed">
                  Accesorii și soluții pentru un montaj complet
                  și un finisaj impecabil.
                </p>

                <div className="flex items-center gap-5 mt-6 md:mt-8 text-sm font-medium">

                  <span className="border-b border-neutral-400 pb-1 group-hover:border-[#C8732D] group-hover:text-[#A65A25] transition-colors">
                    Descoperă accesoriile
                  </span>

                  <span
                    aria-hidden="true"
                    className="text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  >
                    ↗
                  </span>

                </div>

              </motion.div>

            </div>

            {/* Imagine accesorii */}
            <div className="order-1 md:order-2 relative aspect-[16/10] md:aspect-auto md:min-h-[320px] lg:min-h-[380px] overflow-hidden">

              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : { scale: 1.08 }
                }
                whileInView={{ scale: 1 }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 1.5,
                  ease,
                }}
                className="absolute inset-0"
              >

                <Image
                  src="/images/categories/accesorii.webp"
                  alt="Accesorii și soluții de montaj TERAHAUS"
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

              </motion.div>

            </div>

          </Link>

        </motion.div>

        {/* Buton toate produsele pe mobil */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 15 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            ease,
          }}
          className="lg:hidden mt-7"
        >

          <Link
            href="/produse"
            className="flex items-center justify-between border border-[#242424] px-5 py-4 text-sm font-medium hover:bg-[#242424] hover:text-white transition-colors"
          >
            Vezi toate produsele

            <span aria-hidden="true" className="text-lg">
              ↗
            </span>

          </Link>

        </motion.div>

      </div>

    </section>
  )
}
