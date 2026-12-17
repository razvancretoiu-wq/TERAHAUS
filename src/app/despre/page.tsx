
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import {
  ArrowUpRight,
  Package,
  Truck,
  MessageCircle,
  Layers,
  MapPin,
  Check,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Despre noi | TERAHAUS",
  description:
    "TERAHAUS – importator de riflaje WPC, deck WPC, piatră flexibilă și accesorii. Descoperă colecțiile noastre și depozitul din București.",
}

const whatsappUrl =
  `https://wa.me/40727608654?text=${encodeURIComponent(
    "Bună! Aș dori mai multe informații despre produsele TERAHAUS."
  )}`

const samplesUrl =
  `https://wa.me/40727608654?text=${encodeURIComponent(
    "Bună! Aș dori informații despre mostrele produselor TERAHAUS."
  )}`

const benefits = [
  {
    number: "01",
    icon: Layers,
    title: "Import direct",
    description:
      "Materiale atent selecționate pentru proiecte de amenajare interioară și exterioară.",
  },
  {
    number: "02",
    icon: Package,
    title: "Stoc propriu",
    description:
      "Produse disponibile din depozitul nostru din București.",
  },
  {
    number: "03",
    icon: Truck,
    title: "Livrare națională",
    description:
      "Livrăm materialele necesare proiectului tău oriunde în România.",
  },
  {
    number: "04",
    icon: MessageCircle,
    title: "Consultanță gratuită",
    description:
      "Te ajutăm să alegi produsele, accesoriile și soluțiile potrivite.",
  },
]

const categories = [
  {
    number: "01",
    title: "Riflaje exterior",
    description: "Fațade și garduri contemporane.",
    href: "/produse?cat=riflaje-exterior",
    image: "/images/categories/riflaje-exterior.webp",
  },
  {
    number: "02",
    title: "Riflaje interior",
    description: "Textură, eleganță și personalitate.",
    href: "/produse?cat=riflaje-interior",
    image: "/images/categories/riflaje-interior.webp",
  },
  {
    number: "03",
    title: "Deck WPC",
    description: "Confort și design în aer liber.",
    href: "/produse?cat=deck",
    image: "/images/categories/deck-wpc.webp",
  },
  {
    number: "04",
    title: "Piatră flexibilă",
    description: "Frumusețea texturilor naturale.",
    href: "/produse?cat=piatra-flexibila",
    image: "/images/categories/piatra-flexibila.webp",
  },
]

export default function AboutPage() {
  return (
    <main className="bg-[#F8F7F4] text-[#242424]">

      {/* HERO */}
      <section className="relative isolate min-h-[540px] h-[72svh] md:h-[75vh] max-h-[850px] flex items-center overflow-hidden bg-[#242424] text-white">

        <Image
          src="/about/hero.jpg"
          alt="Materiale pentru arhitectură contemporană TERAHAUS"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 xl:px-20">

          <div className="max-w-3xl">

            <div className="flex items-center gap-3 mb-6">

              <span className="w-9 h-px bg-[#C8732D]" />

              <span className="text-[11px] uppercase tracking-[0.2em] text-white/80">
                Despre TERAHAUS
              </span>

            </div>

            <h1 className="text-[42px] sm:text-[56px] lg:text-[72px] xl:text-[84px] font-medium leading-[1.05] tracking-[-0.05em]">
              Mai mult decât
              <br />
              materiale.
            </h1>

            <p className="mt-7 max-w-xl text-sm md:text-lg leading-relaxed text-white/80">
              Credem că fiecare spațiu merită să aibă
              personalitate. Aducem împreună materiale,
              texturi și soluții pentru arhitectura
              contemporană.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-3">

              <Link
                href="/produse"
                className="inline-flex items-center justify-between gap-8 bg-white text-[#242424] px-6 py-4 text-sm font-medium hover:bg-[#EAE5DE] transition-colors"
              >
                Descoperă colecțiile
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center border border-white/60 px-6 py-4 text-sm font-medium hover:bg-white hover:text-[#242424] transition-colors"
              >
                Contactează-ne
              </Link>

            </div>

          </div>

        </div>

        <div className="absolute bottom-8 right-16 hidden lg:block text-[10px] uppercase tracking-[0.2em] text-white/60">
          Designed for modern living
        </div>

      </section>

      {/* CINE SUNTEM */}
      <section className="py-16 md:py-24 lg:py-28">

        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 xl:px-20">

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">

            <div>

              <div className="flex items-center gap-3 mb-5">

                <span className="w-8 h-px bg-[#C8732D]" />

                <span className="text-[11px] uppercase tracking-[0.18em] text-[#A65A25]">
                  01 — Cine suntem
                </span>

              </div>

              <h2 className="text-[34px] md:text-[48px] xl:text-[56px] font-medium tracking-[-0.045em] leading-[1.1]">
                Design contemporan.
                <br />
                Materiale atent alese.
              </h2>

              <p className="mt-6 text-sm md:text-base leading-[1.9] text-neutral-600">
                TERAHAUS este un importator direct de
                materiale pentru amenajări interioare
                și exterioare, cu accent pe design,
                funcționalitate și calitate.
              </p>

              <p className="mt-4 text-sm md:text-base leading-[1.9] text-neutral-600">
                Portofoliul nostru reunește riflaje WPC,
                deck pentru terase, piatră flexibilă
                și accesorii pentru montaj, oferind
                soluții pentru locuințe, spații
                comerciale și proiecte arhitecturale.
              </p>

              <div className="mt-8 space-y-4">

                {[
                  "Materiale disponibile din stoc.",
                  "Soluții pentru interior și exterior.",
                  "Consultanță pentru alegerea produselor.",
                  "Recomandări privind accesoriile și montajul.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 text-sm text-neutral-700"
                  >
                    <Check
                      size={17}
                      strokeWidth={1.5}
                      className="text-[#A65A25] shrink-0"
                    />

                    <span>{item}</span>
                  </div>
                ))}

              </div>

            </div>

            <div className="relative aspect-[4/5] md:aspect-[5/4] overflow-hidden bg-[#EAE5DE]">

              <Image
                src="/about/detail.jpg"
                alt="Detalii și texturi ale materialelor TERAHAUS"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />

            </div>

          </div>

        </div>

      </section>

      {/* AVANTAJE */}
      <section className="bg-[#EAE5DE] py-16 md:py-24 lg:py-28">

        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 xl:px-20">

          <div className="mb-12 md:mb-16">

            <div className="flex items-center gap-3 mb-5">

              <span className="w-8 h-px bg-[#C8732D]" />

              <span className="text-[11px] uppercase tracking-[0.18em] text-[#A65A25]">
                02 — Avantajele TERAHAUS
              </span>

            </div>

            <h2 className="text-[34px] md:text-[48px] xl:text-[56px] font-medium tracking-[-0.045em] leading-tight">
              De ce TERAHAUS?
            </h2>

          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 lg:gap-8">

            {benefits.map((benefit) => {
              const Icon = benefit.icon

              return (
                <div
                  key={benefit.number}
                  className="border-t border-[#242424]/20 pt-6 md:pt-8"
                >

                  <div className="flex items-center justify-between mb-7">

                    <Icon
                      size={34}
                      strokeWidth={1.25}
                    />

                    <span className="text-xs text-neutral-500">
                      {benefit.number}
                    </span>

                  </div>

                  <h3 className="text-base md:text-xl font-medium tracking-tight">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-xs md:text-sm leading-relaxed text-neutral-600">
                    {benefit.description}
                  </p>

                </div>
              )
            })}

          </div>

        </div>

      </section>

      {/* COLECTII */}
      <section className="py-16 md:py-24 lg:py-28">

        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-16 xl:px-20">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">

            <div>

              <div className="flex items-center gap-3 mb-5">

                <span className="w-8 h-px bg-[#C8732D]" />

                <span className="text-[11px] uppercase tracking-[0.18em] text-[#A65A25]">
                  03 — Colecțiile noastre
                </span>

              </div>

              <h2 className="text-[34px] md:text-[48px] xl:text-[56px] font-medium tracking-[-0.045em] leading-[1.1]">
                Materiale pentru
                <br />
                fiecare spațiu.
              </h2>

            </div>

            <Link
              href="/produse"
              className="inline-flex self-start md:self-auto items-center gap-6 border-b border-[#242424] pb-2 text-sm hover:text-[#A65A25]"
            >
              Toate produsele
              <ArrowUpRight size={17} />
            </Link>

          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-8 md:gap-6">

            {categories.map((category) => (
              <Link
                key={category.number}
                href={category.href}
                className="group block min-w-0"
              >

                <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE5DE]">

                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    sizes="(max-width: 1023px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute bottom-3 right-3 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center group-hover:bg-[#242424] group-hover:text-white transition-colors">

                    <ArrowUpRight
                      size={20}
                      strokeWidth={1.5}
                    />

                  </div>

                </div>

                <div className="pt-4">

                  <span className="text-[10px] text-neutral-500">
                    {category.number}
                  </span>

                  <h3 className="mt-1 text-base md:text-xl font-medium tracking-tight">
                    {category.title}
                  </h3>

                  <p className="hidden sm:block mt-2 text-xs md:text-sm text-neutral-500">
                    {category.description}
                  </p>

                </div>

              </Link>
            ))}

          </div>

          {/* Accesorii */}
          <Link
            href="/produse?cat=accesorii"
            className="group mt-10 md:mt-14 grid md:grid-cols-2 bg-[#EAE5DE] overflow-hidden"
          >

            <div className="flex flex-col justify-center p-7 md:p-12 lg:p-16 order-2 md:order-1">

              <span className="text-[10px] uppercase tracking-[0.18em] text-[#A65A25]">
                05 — Accesorii
              </span>

              <h3 className="mt-4 text-[28px] md:text-[40px] font-medium tracking-[-0.04em] leading-tight">
                Detaliile fac diferența.
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                Profile, prinderi și accesorii pentru
                un montaj complet și un finisaj atent
                realizat.
              </p>

              <span className="mt-7 inline-flex self-start items-center gap-6 border-b border-[#242424] pb-2 text-sm">
                Descoperă accesoriile
                <ArrowUpRight size={17} />
              </span>

            </div>

            <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[320px] overflow-hidden order-1 md:order-2">

              <Image
                src="/images/categories/accesorii.webp"
                alt="Accesorii pentru montaj TERAHAUS"
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

            </div>

          </Link>

        </div>

      </section>

      {/* DEPOZIT SI MOSTRE */}
      <section className="bg-[#242424] text-white py-16 md:py-24 lg:py-28">

        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 xl:px-20">

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            <div>

              <div className="flex items-center gap-3 mb-5">

                <span className="w-8 h-px bg-[#C8732D]" />

                <span className="text-[11px] uppercase tracking-[0.18em] text-white/60">
                  04 — Depozit și mostre
                </span>

              </div>

              <h2 className="text-[34px] md:text-[48px] xl:text-[56px] font-medium tracking-[-0.045em] leading-[1.1]">
                Descoperă materialele.
                <br />
                Alege în cunoștință de cauză.
              </h2>

              <p className="mt-6 text-sm md:text-base leading-relaxed text-white/65">
                Te invităm la depozitul nostru din
                București, unde poți descoperi produsele,
                compara nuanțele și analiza texturile
                înainte de a lua o decizie.
              </p>

              <p className="mt-4 text-sm md:text-base leading-relaxed text-white/65">
                Contactează-ne pentru informații despre
                disponibilitatea produselor și a mostrelor.
              </p>

              <div className="mt-7 flex items-start gap-3">

                <MapPin
                  size={22}
                  strokeWidth={1.5}
                  className="text-[#C8732D] shrink-0"
                />

                <div>

                  <p className="text-sm font-medium">
                    Depozit TERAHAUS
                  </p>

                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    Splaiul Unirii nr. 845
                    <br />
                    Sector 3, București
                  </p>

                </div>

              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">

                <a
                  href={samplesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-6 bg-white text-[#242424] px-6 py-4 text-sm font-medium hover:bg-[#EAE5DE] transition-colors"
                >
                  Solicită mostre
                  <ArrowUpRight size={18} />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center border border-white/50 px-6 py-4 text-sm hover:bg-white hover:text-[#242424] transition-colors"
                >
                  Vezi locația
                </Link>

              </div>

            </div>

            <div className="relative aspect-[4/3] overflow-hidden bg-neutral-800">

              <Image
                src="/about/warehouse.jpg"
                alt="Depozit și materiale TERAHAUS"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />

            </div>

          </div>

        </div>

      </section>

      {/* CTA FINAL */}
      <section className="py-16 md:py-24 lg:py-28">

        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 xl:px-20 text-center">

          <p className="text-[11px] uppercase tracking-[0.2em] text-[#A65A25]">
            Proiectul tău începe aici
          </p>

          <h2 className="mt-5 text-[36px] md:text-[54px] lg:text-[64px] font-medium tracking-[-0.05em] leading-tight">
            Hai să construim împreună.
          </h2>

          <p className="mt-5 max-w-xl mx-auto text-sm md:text-base leading-relaxed text-neutral-600">
            Spune-ne ce ai în minte. Te ajutăm să
            descoperi materialele potrivite pentru
            proiectul tău.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-between gap-10 bg-[#242424] text-white px-7 py-4 text-sm font-medium hover:bg-[#A65A25] transition-colors"
          >
            Discută cu noi
            <ArrowUpRight size={18} />
          </a>

        </div>

      </section>

    </main>
  )
}
