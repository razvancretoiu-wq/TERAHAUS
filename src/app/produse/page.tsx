
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ChevronRight } from "lucide-react"
import { products } from "@/data/products"

const categories = [
  {
    key: "",
    label: "Toate produsele",
    shortLabel: "Toate",
    href: "/produse",
    description:
      "Descoperă colecțiile TERAHAUS. Materiale contemporane pentru amenajări interioare și exterioare.",
  },
  {
    key: "riflaje-exterior",
    label: "Riflaje exterior",
    shortLabel: "Riflaje exterior",
    href: "/produse?cat=riflaje-exterior",
    description:
      "Soluții contemporane pentru placarea fațadelor, gardurilor și spațiilor exterioare.",
  },
  {
    key: "riflaje-interior",
    label: "Riflaje interior",
    shortLabel: "Riflaje interior",
    href: "/produse?cat=riflaje-interior",
    description:
      "Texturi, culori și detalii care aduc personalitate spațiilor interioare.",
  },
  {
    key: "deck",
    label: "Deck WPC",
    shortLabel: "Deck WPC",
    href: "/produse?cat=deck",
    description:
      "Descoperă soluțiile pentru terase, grădini și zone de relaxare în aer liber.",
  },
  {
    key: "piatra-flexibila",
    label: "Piatră flexibilă",
    shortLabel: "Piatră flexibilă",
    href: "/produse?cat=piatra-flexibila",
    description:
      "Frumusețea texturilor naturale, reinterpretată pentru amenajări contemporane.",
  },
  {
    key: "panouri-decorative",
    label: "Panouri decorative",
    shortLabel: "Panouri decorative",
    href: "/produse?cat=panouri-decorative",
    description:
      "Suprafețe decorative pentru interioare cu personalitate.",
  },
  {
    key: "accesorii",
    label: "Accesorii",
    shortLabel: "Accesorii",
    href: "/produse?cat=accesorii",
    description:
      "Accesorii și soluții pentru un montaj complet și finisaje atent realizate.",
  },
]

const categoryLabel: Record<string, string> = {
  "riflaje-exterior": "Riflaje exterior",
  "riflaje-interior": "Riflaje interior",
  deck: "Deck WPC",
  "piatra-flexibila": "Piatră flexibilă",
  "panouri-decorative": "Panouri decorative",
  accesorii: "Accesorii",
}

const whatsappUrl =
  "https://wa.me/40727608654?text=Bun%C4%83!%20A%C8%99%20dori%20o%20ofert%C4%83%20pentru%20produsele%20TERAHAUS."

export default async function ProdusePage({
  searchParams,
}: {
  searchParams?: Promise<{ cat?: string }>
}) {
  const params = await searchParams

  const activeCategory =
    categories.find((category) => category.key === params?.cat) ||
    categories[0]

  const active = activeCategory.key

  const activeProducts = products.filter(
    (product) => product.active !== false
  )

  const filtered = active
    ? activeProducts.filter(
        (product) => product.category === active
      )
    : activeProducts

  const categoriesWithCount = categories
    .map((category) => ({
      ...category,
      count: category.key
        ? activeProducts.filter(
            (product) => product.category === category.key
          ).length
        : activeProducts.length,
    }))
    .filter(
      (category) =>
        category.key === "" ||
        category.count > 0 ||
        category.key === active
    )

  return (
    <main className="min-h-screen bg-[#F8F7F4] text-[#242424] pb-16 md:pb-24">

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-16 xl:px-20">

        {/* Breadcrumb */}
        <nav
          aria-label="Navigare"
          className="flex flex-wrap items-center gap-2 pt-6 md:pt-8 text-[11px] md:text-xs text-neutral-500"
        >
          <Link
            href="/"
            className="hover:text-[#A65A25] transition-colors"
          >
            Acasă
          </Link>

          <ChevronRight size={12} />

          <Link
            href="/produse"
            className="hover:text-[#A65A25] transition-colors"
          >
            Colecții
          </Link>

          {active && (
            <>
              <ChevronRight size={12} />
              <span className="text-[#242424]">
                {activeCategory.label}
              </span>
            </>
          )}
        </nav>

        {/* Titlu catalog */}
        <div className="pt-10 pb-10 md:pt-16 md:pb-14 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-[#C8732D]" />

              <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#A65A25] font-medium">
                Colecții TERAHAUS
              </span>
            </div>

            <h1 className="text-[36px] sm:text-[48px] lg:text-[68px] font-medium tracking-[-0.045em] leading-[1.08]">
              {active
                ? activeCategory.label
                : "Descoperă colecțiile"}
              .
            </h1>

            <p className="mt-5 max-w-2xl text-sm md:text-base leading-relaxed text-neutral-600">
              {activeCategory.description}
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-between gap-10 bg-[#242424] text-white px-6 py-4 text-sm font-medium hover:bg-[#A65A25] transition-colors"
          >
            Solicită ofertă

            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Filtre categorii */}
        <nav
          aria-label="Categorii de produse"
          className="flex flex-wrap gap-2 border-y border-[#DEDAD4] py-5"
        >
          {categoriesWithCount.map((category) => {
            const isActive = category.key === active

            return (
              <Link
                key={category.href}
                href={category.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex items-center gap-3 border px-3 py-3 md:px-5 text-xs md:text-sm transition-colors ${
                  isActive
                    ? "bg-[#242424] border-[#242424] text-white"
                    : "bg-white border-[#DEDAD4] text-[#242424] hover:border-[#242424]"
                }`}
              >
                {category.shortLabel}

                <span
                  className={`text-[10px] ${
                    isActive
                      ? "text-white/60"
                      : "text-neutral-400"
                  }`}
                >
                  {category.count}
                </span>
              </Link>
            )
          })}
        </nav>

        {/* Numar produse */}
        <div className="flex items-center justify-between py-6 md:py-8">
          <p className="text-xs md:text-sm text-neutral-500">
            {filtered.length}{" "}
            {filtered.length === 1 ? "produs" : "produse"}
          </p>

          <span className="hidden sm:block text-[10px] uppercase tracking-[0.18em] text-neutral-400">
            Colecția TERAHAUS
          </span>
        </div>

        {/* Lista produselor */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-5 md:gap-y-12 lg:gap-x-6">

            {filtered.map((product) => (
              <Link
                key={product.slug}
                href={`/produse/${product.slug}`}
                className="group block min-w-0"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-white">

                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    sizes="(max-width: 1023px) 50vw, (max-width: 1440px) 25vw, 320px"
                  />

                  {product.badge && (
                    <span className="absolute left-2 top-2 md:left-4 md:top-4 bg-[#242424] text-white px-2 py-1.5 md:px-3 text-[9px] md:text-[10px] uppercase tracking-wider">
                      {product.badge}
                    </span>
                  )}

                  <div className="absolute bottom-3 right-3 md:bottom-4 md:right-4 flex items-center justify-center w-8 h-8 md:w-11 md:h-11 rounded-full bg-[#F8F7F4] text-[#242424] group-hover:bg-[#242424] group-hover:text-white transition-colors">

                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.4}
                    />

                  </div>
                </div>

                <div className="pt-4 md:pt-5">

                  <p className="text-[9px] md:text-[10px] uppercase tracking-[0.12em] text-neutral-500">
                    {categoryLabel[product.category] ||
                      product.category}
                  </p>

                  <h2 className="mt-2 text-[14px] sm:text-base lg:text-lg font-medium leading-snug tracking-tight group-hover:text-[#A65A25] transition-colors">
                    {product.title}
                  </h2>

                  <div className="mt-4 flex items-center justify-between border-t border-[#DEDAD4] pt-3">

                    <span className="text-[11px] md:text-xs text-neutral-600 group-hover:text-[#242424]">
                      Vezi detalii
                    </span>

                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.5}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />

                  </div>
                </div>
              </Link>
            ))}

          </div>
        ) : (
          <div className="bg-white border border-[#DEDAD4] px-6 py-16 md:py-24 text-center">

            <h2 className="text-2xl md:text-3xl font-medium tracking-tight">
              Descoperă mai multe posibilități.
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm md:text-base leading-relaxed text-neutral-600">
              Contactează-ne pentru informații despre produsele
              din această categorie, disponibilitate și oferte.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-8 bg-[#242424] px-6 py-4 text-sm text-white hover:bg-[#A65A25] transition-colors"
            >
              Contactează-ne
              <ArrowUpRight size={17} />
            </a>

            <div className="mt-6">
              <Link
                href="/produse"
                className="text-sm underline underline-offset-4"
              >
                Vezi toate produsele
              </Link>
            </div>
          </div>
        )}

        <p className="mt-12 text-[11px] md:text-xs text-neutral-500 leading-relaxed">
          Imaginile sunt cu titlu de prezentare. Pentru informații
          suplimentare despre produse și disponibilitate,
          contactează echipa TERAHAUS.
        </p>

        {/* Consultanta */}
        <section className="mt-12 md:mt-20 bg-[#EAE5DE] px-6 py-10 md:px-12 md:py-14 lg:px-16">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">

            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#A65A25] mb-4">
                Consultanță TERAHAUS
              </p>

              <h2 className="text-[28px] md:text-[40px] font-medium tracking-[-0.04em] leading-tight">
                Nu știi ce material să alegi?
              </h2>

              <p className="mt-4 max-w-xl text-sm md:text-base text-neutral-600 leading-relaxed">
                Spune-ne mai multe despre proiectul tău.
                Te ajutăm să găsești soluția potrivită.
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-between gap-8 bg-[#242424] text-white px-6 py-4 text-sm font-medium hover:bg-[#A65A25] transition-colors"
            >
              Discută cu noi

              <ArrowUpRight
                size={18}
                strokeWidth={1.5}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

          </div>
        </section>

      </div>
    </main>
  )
}
