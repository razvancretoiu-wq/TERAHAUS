
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    number: "01",
    title: "Arhitectură exterioară",
    description: "Fațade cu personalitate.",
    image: "/images/inspiration/fatade.webp",
    href: "/produse?cat=riflaje-exterior",
    featured: true,
  },
  {
    number: "02",
    title: "Terase și grădini",
    description: "Confort în aer liber.",
    image: "/images/inspiration/terase.webp",
    href: "/produse?cat=deck",
    featured: false,
  },
  {
    number: "03",
    title: "Design interior",
    description: "Eleganță în fiecare detaliu.",
    image: "/images/inspiration/interior.webp",
    href: "/produse?cat=riflaje-interior",
    featured: false,
  },
  {
    number: "04",
    title: "Garduri contemporane",
    description: "Placări exterioare cu riflaje WPC.",
    image: "/images/inspiration/garduri.webp",
    href: "/produse?cat=riflaje-exterior",
    featured: false,
  },
  {
    number: "05",
    title: "Texturi naturale",
    description: "Suprafețe cu personalitate.",
    image: "/images/inspiration/piatra.webp",
    href: "/produse?cat=piatra-flexibila",
    featured: false,
  },
]

export default function InspirationGrid() {
  return (
    <section
      id="inspiratie"
      className="bg-white text-[#242424] py-14 md:py-20 lg:py-28 scroll-mt-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-16 xl:px-20">

        {/* Titlu sectiune */}
        <div className="mb-9 md:mb-14">

          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-[#C8732D]" />

            <span className="text-[11px] uppercase tracking-[0.2em] text-[#A65A25] font-medium">
              02 — Inspirație TERAHAUS
            </span>
          </div>

          <h2 className="text-[32px] sm:text-[42px] lg:text-[58px] font-medium tracking-[-0.045em] leading-[1.1]">
            Imaginează-ți
            <br className="hidden md:block" />
            {" "}posibilitățile.
          </h2>

          <p className="mt-5 max-w-xl text-sm md:text-base leading-relaxed text-neutral-500">
            Materiale care transformă spațiile și definesc
            stilul de viață. Descoperă posibilitățile de
            amenajare cu produsele TERAHAUS.
          </p>

        </div>

        {/* Galerie */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 md:gap-y-10 lg:gap-x-6">

          {projects.map((project) => (
            <Link
              key={project.number}
              href={project.href}
              className={`group block ${
                project.featured ? "col-span-2" : "col-span-1"
              }`}
            >

              <div
                className={`relative overflow-hidden bg-[#EAE5DE] ${
                  project.featured
                    ? "aspect-[4/3] md:aspect-[16/8]"
                    : "aspect-[4/5] md:aspect-[4/3]"
                }`}
              >

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes={
                    project.featured
                      ? "(max-width: 1440px) 100vw, 1280px"
                      : "(max-width: 768px) 50vw, 640px"
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />

                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />

                <div className="absolute bottom-3 right-3 md:bottom-5 md:right-5 flex items-center justify-center w-9 h-9 md:w-12 md:h-12 rounded-full bg-white text-[#242424] group-hover:bg-[#242424] group-hover:text-white transition-colors duration-300">

                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />

                </div>

              </div>

              <div className="mt-3 md:mt-5">

                <p className="text-[10px] md:text-xs tracking-[0.15em] text-neutral-400 mb-2">
                  {project.number} / INSPIRAȚIE
                </p>

                <h3
                  className={`font-medium tracking-tight group-hover:text-[#A65A25] transition-colors ${
                    project.featured
                      ? "text-xl md:text-3xl"
                      : "text-[15px] sm:text-xl md:text-2xl"
                  }`}
                >
                  {project.title}
                </h3>

                <p className="mt-2 text-xs md:text-sm text-neutral-500 hidden sm:block">
                  {project.description}
                </p>

              </div>

            </Link>
          ))}

        </div>

        <p className="mt-6 text-xs text-neutral-500">
          Imagini cu titlu de inspirație pentru amenajări.
        </p>

        {/* Buton final */}
        <div className="mt-10 md:mt-14 flex justify-center">

          <Link
            href="/produse"
            className="group inline-flex items-center justify-between gap-10 border border-[#242424] px-7 py-4 text-sm font-medium hover:bg-[#242424] hover:text-white transition-colors duration-300"
          >

            Descoperă toate materialele

            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />

          </Link>

        </div>

      </div>
    </section>
  )
}
