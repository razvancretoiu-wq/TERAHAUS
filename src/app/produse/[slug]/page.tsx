import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import {
  ArrowUpRight,
  ChevronRight,
  Check,
  MessageCircle,
  Truck,
  MapPin,
} from "lucide-react"
import { products } from "@/data/products"
import ProductGallery from "@/components/ProductGallery"
import ProductReveal from "@/components/ProductReveal"

const categoryLabel: Record<string, string> = {
  "panouri-decorative": "Panouri decorative",
  deck: "Deck WPC",
  "piatra-flexibila": "Piatră flexibilă",
  "riflaje-interior": "Riflaje interior",
  "riflaje-exterior": "Riflaje exterior",
  accesorii: "Accesorii",
}

// Prezentare premium generată din datele produsului.
function getPresentation(product: (typeof products)[number], images: string[]) {
  const isInterior = product.category === "riflaje-interior"
 if ((!isInterior && product.category !== "riflaje-exterior" && product.category !== "deck") || images.length < 4) return undefined
  if (!product.image.startsWith(`/images/products/${product.category}/`)) return undefined
  const material = product.features.find((feature) => feature.startsWith("Material:"))?.slice("Material:".length).trim()
  if (!material || !(isInterior ? /^PVC\b/i : /^WPC\b/i).test(material)) return undefined

  const variants = product.features.flatMap((feature) => {
    const match = feature.match(/^Dimensiun(?:e|i):\s*(\d+)\s*[×x*]\s*(\d+)\s*[×x*]\s*(\d+)\s*mm$/i)
    return match ? [{ length: Number(match[1]), width: Number(match[2]), thickness: Number(match[3]) }] : []
  })
  const first = variants[0]
  const usefulWidthMatch = product.features.find((feature) => feature.startsWith("Lățime utilă:"))?.match(/(\d+)\s*mm/)
  if (!first || variants.some((variant) => variant.width !== first.width || variant.thickness !== first.thickness)) return undefined

  return {
    material,
    lengths: Array.from(new Set(variants.map((variant) => variant.length))),
    width: first.width,
    usefulWidth: usefulWidthMatch ? Number(usefulWidthMatch[1]) : undefined,
    benefits: product.features.filter((feature) => !/^(Material|Dimensiune|Dimensiuni|Lățime totală|Lățime utilă|Grosime):/i.test(feature)),
    thickness: first.thickness,
    detail: images[1],
    renders: images.slice(2),
    description: product.slug === "riflaj-wpc-coextrudat-walnut-color"
      ? "Finisajul Walnut Color, inspirat de lemnul de nuc, aduce căldură și profunzime suprafețelor exterioare. Profilul tridimensional creează un joc de lumini și umbre, iar stratul protector coextrudat contribuie la rezistența la UV, umiditate și intemperii. Potrivit pentru fațade, garduri, pereți și tavane exterioare, materialul oferă un aspect contemporan cu întreținere redusă. Alege lungimea potrivită proiectului tău."
      : product.short,
  }
}

type PageProps = {
  searchParams?: Promise<{ lungime?: string }>
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params

  const product = products.find(
    (p) => p.slug === slug && p.active !== false
  )

  if (!product) {
    return {
      title: "Produs indisponibil | TERAHAUS",
    }
  }

  return {
    title: `${product.title} | TERAHAUS`,
    description:
      product.short ||
      `Descoperă ${product.title} din colecția TERAHAUS.`,
    openGraph: {
      title: `${product.title} | TERAHAUS`,
      description: product.short,
      images: [product.image],
    },
  }
}

export default async function ProductPage({
  params,
  searchParams,
}: PageProps) {
  const { slug } = await params

  const product = products.find(
    (p) => p.slug === slug && p.active !== false
  )

  if (!product) {
    return notFound()
  }

  const productImages = Array.from(
    new Set([
      product.image,
      ...(product.images || []),
    ])
  ).filter(Boolean)

  const collection = products.filter(
    (p) =>
      p.category === product.category &&
      p.active !== false
  )

  const related = collection
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4)

  const isFlexibleStone =
    product.category === "piatra-flexibila"

  const currentCategoryLabel =
    categoryLabel[product.category] ?? product.category

  const presentation = getPresentation(product, productImages)
  const query = await searchParams
  const requestedLength = Number(query?.lungime)
  const length = presentation?.lengths.includes(requestedLength) ? requestedLength : presentation?.lengths[0]
  const dimensions = presentation && length ? `${length} × ${presentation.width} × ${presentation.thickness} mm` : undefined
  const whatsappUrl =
    `https://wa.me/40727608654?text=${encodeURIComponent(
      `Bună! Aș dori o ofertă pentru produsul ${product.title}${dimensions ? `, dimensiunea ${dimensions}` : ""}.`
    )}`

  return (
    <main className="bg-[#F8F7F4] text-[#242424] pb-16 md:pb-24">

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-16 xl:px-20">

        {/* Navigare */}
        <nav
          aria-label="Navigare"
          className="flex flex-wrap items-center gap-2 pt-6 md:pt-8 pb-7 md:pb-10 text-[11px] md:text-xs text-neutral-500"
        >
          <Link
            href="/"
            className="hover:text-[#A65A25]"
          >
            Acasă
          </Link>

          <ChevronRight size={12} />

          <Link
            href="/produse"
            className="hover:text-[#A65A25]"
          >
            Produse
          </Link>

          <ChevronRight size={12} />

          <Link
            href={`/produse?cat=${product.category}`}
            className="hover:text-[#A65A25]"
          >
            {currentCategoryLabel}
          </Link>

          <ChevronRight size={12} />

          <span className="text-[#242424]">
            {product.title}
          </span>
        </nav>

        {/* Produs */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-14 xl:gap-20 items-start">

          {/* Galerie foto */}
          <ProductGallery
            key={product.slug}
            images={productImages}
            title={product.title}
            badge={product.badge}
          />

          {/* Informatii produs */}
          <div className="min-w-0 lg:pt-3">

            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-[#C8732D]" />

              <span className="text-[10px] md:text-xs uppercase tracking-[0.18em] text-[#A65A25] font-medium">
                {currentCategoryLabel}
              </span>
            </div>

            <h1 className="text-[32px] sm:text-[40px] xl:text-[48px] font-medium leading-[1.12] tracking-[-0.045em]">
              {product.title}
            </h1>

            {product.short && (
              <p className="mt-5 text-sm md:text-base leading-relaxed text-neutral-600">
                {presentation ? `Finisaj inspirat de lemnul natural. ${presentation.material} pentru arhitectură contemporană.` : product.short}
              </p>
            )}

            {/* Alte produse din colectie */}
            {collection.length > 1 && (
              <div className="mt-7 border-t border-[#DEDAD4] pt-6">

                <p className="text-[10px] uppercase tracking-[0.18em] text-neutral-500 mb-4">
                  Descoperă gama
                </p>

                <div className="flex flex-wrap gap-2">

                  {collection.map((item) => {
                    const isCurrent =
                      item.slug === product.slug

                    return (
                      <Link
                        key={item.slug}
                        href={`/produse/${item.slug}`}
                        title={item.title}
                        aria-label={item.title}
                        aria-current={
                          isCurrent ? "page" : undefined
                        }
                        className={`relative w-16 h-16 md:w-[76px] md:h-[76px] bg-white border-2 transition-colors ${
                          isCurrent
                            ? "border-[#C8732D]"
                            : "border-transparent hover:border-[#242424]"
                        }`}
                      >
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="76px"
                          className="object-contain"
                        />

                        {isCurrent && (
                          <span className="absolute right-0 bottom-0 bg-[#C8732D] text-white p-0.5">
                            <Check size={12} />
                          </span>
                        )}
                      </Link>
                    )
                  })}

                </div>

              </div>
            )}

            {presentation && (
              <section className="mt-7 border-t border-[#DEDAD4] pt-6">
                <h2 className="text-sm font-medium mb-3">Alege dimensiunea</h2>
                <div className="flex flex-wrap gap-2">
                  {presentation.lengths.map((option) => (
                    <Link key={option} scroll={false} href={`/produse/${product.slug}?lungime=${option}`}
                      aria-current={length === option ? "true" : undefined}
                      className={`border px-4 py-3 text-xs transition-colors ${length === option ? "bg-[#242424] text-white border-[#242424]" : "border-[#DEDAD4] hover:border-[#242424]"}`}>
                      {option} × {presentation.width} × {presentation.thickness} mm
                    </Link>
                  ))}
                </div>
              </section>
            )}
            {/* Butoane oferta */}
            <div className="mt-8 flex flex-col gap-3">

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 bg-[#242424] text-white px-5 md:px-6 py-4 md:py-5 text-sm font-medium hover:bg-[#A65A25] transition-colors"
              >
                <span className="flex items-center gap-3">
                  <MessageCircle
                    size={20}
                    strokeWidth={1.5}
                  />

                  Solicită ofertă pe WhatsApp
                </span>

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.5}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <Link
                href="/contact"
                className="flex items-center justify-center border border-[#242424] px-6 py-4 text-sm font-medium hover:bg-[#242424] hover:text-white transition-colors"
              >
                Contactează-ne
              </Link>

            </div>

            {/* Servicii */}
            <div className="mt-6 grid grid-cols-2 gap-3">

              <div className="flex items-center gap-3 text-xs text-neutral-600">
                <Truck
                  size={21}
                  strokeWidth={1.3}
                  className="shrink-0"
                />

                <span>Livrare națională</span>
              </div>

              <Link
                href="/contact"
                className="flex items-center gap-3 text-xs text-neutral-600 hover:text-[#A65A25]"
              >
                <MapPin
                  size={21}
                  strokeWidth={1.3}
                  className="shrink-0"
                />

                <span>Depozit București</span>
              </Link>

            </div>

            {/* Caracteristici tehnice */}
            {!presentation && product.features?.length > 0 && (
              <section className="mt-9 border-t border-[#DEDAD4] pt-7">

                <h2 className="text-xl md:text-2xl font-medium tracking-tight">
                  Specificații și caracteristici
                </h2>

                <ul className="mt-5">

                  {product.features.map((feature, index) => (
                    <li
                      key={`${feature}-${index}`}
                      className="flex items-start gap-3 border-b border-[#DEDAD4] py-3.5 text-sm leading-relaxed text-neutral-700"
                    >
                      <Check
                        size={16}
                        strokeWidth={1.5}
                        className="mt-0.5 shrink-0 text-[#A65A25]"
                      />

                      <span>{feature}</span>
                    </li>
                  ))}

                </ul>

              </section>
            )}

            {/* Adeziv pentru piatra flexibila */}
            {isFlexibleStone && (
              <section className="mt-8 bg-[#EAE5DE] p-5 md:p-7">

                <p className="text-[10px] uppercase tracking-[0.18em] text-[#A65A25] mb-3">
                  Montaj recomandat
                </p>

                <h2 className="text-xl font-medium tracking-tight">
                  Adeziv special pentru piatră flexibilă
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  Pentru montaj recomandăm utilizarea
                  adezivului special destinat pietrei
                  flexibile.
                </p>

                <div className="mt-5 grid grid-cols-3 gap-2">

                  <div className="bg-[#F8F7F4] p-3">
                    <p className="text-[10px] text-neutral-500">
                      Ambalaj
                    </p>
                    <p className="mt-2 text-sm md:text-base font-medium">
                      35 kg
                    </p>
                  </div>

                  <div className="bg-[#F8F7F4] p-3">
                    <p className="text-[10px] text-neutral-500">
                      Acoperire
                    </p>
                    <p className="mt-2 text-sm md:text-base font-medium">
                      10–14 m²
                    </p>
                  </div>

                  <div className="bg-[#F8F7F4] p-3">
                    <p className="text-[10px] text-neutral-500">
                      Preț
                    </p>
                    <p className="mt-2 text-sm md:text-base font-medium">
                      310 lei
                    </p>
                  </div>

                </div>

              </section>
            )}

          </div>

        </div>

        {presentation && (
          <div className="mt-16 md:mt-24 space-y-16 md:space-y-24">
            <ProductReveal>
              <section className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
                <div className="relative aspect-square bg-white overflow-hidden">
                  <Image src={presentation.detail} alt={`${product.title} – detaliu`} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-contain" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#A65A25] mb-4">01 — Material și textură</p>
                  <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-tight">{product.category === "riflaje-interior" ? "Eleganța lemnului. Avantajele PVC." : "Frumusețea lemnului. Avantajele WPC."}</h2>
                  <p className="mt-6 text-sm md:text-base leading-relaxed text-neutral-600">{presentation.description}</p>
                </div>
              </section>
            </ProductReveal>
            <section>
              <ProductReveal>
                <p className="text-xs uppercase tracking-[0.18em] text-[#A65A25] mb-4">02 — Inspirație</p>
                <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-8">Imaginează-ți posibilitățile.</h2>
              </ProductReveal>
              <div className="space-y-8 md:space-y-12">
                {presentation.renders.map((src, index) => (
                  <ProductReveal key={src}>
                    <div className="relative aspect-[4/3] md:aspect-[16/9] bg-[#EAE5DE] overflow-hidden">
                      <Image src={src} alt={`${product.title} – randare ${index + 1}`} fill sizes="100vw" className="object-contain" />
                    </div>
                    <p className="mt-3 text-xs text-neutral-500">Randare de inspirație {String(index + 1).padStart(2, "0")}</p>
                  </ProductReveal>
                ))}
              </div>
            </section>
            <ProductReveal>
              <section className="bg-[#EAE5DE] p-6 md:p-12">
                <h2 className="text-2xl md:text-4xl font-medium tracking-tight mb-6">Specificații tehnice</h2>
                <dl>
                  {[["Material", presentation.material], ["Lungimi disponibile", presentation.lengths.join(" / ") + " mm"], ["Lungime selectată", `${length} mm`], ["Lățime totală", `${presentation.width} mm`], ...(presentation.usefulWidth !== undefined ? [["Lățime utilă", `${presentation.usefulWidth} mm`]] : []), ["Grosime", `${presentation.thickness} mm`]].map(([label, value]) => (
                    <div key={label} className="grid grid-cols-2 gap-4 border-b border-[#DEDAD4] py-4 text-sm">
                      <dt className="text-neutral-600">{label}</dt><dd className="font-medium text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
                {presentation.benefits.length > 0 && (
                  <div className="mt-8">
                    <h3 className="text-xl md:text-2xl font-medium mb-4">Avantaje și caracteristici</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                      {presentation.benefits.map((feature, index) => (
                        <li key={`${feature}-${index}`} className="flex items-start gap-3 border-b border-[#DEDAD4] py-3.5 text-sm leading-relaxed">
                          <Check size={16} className="mt-0.5 shrink-0 text-[#A65A25]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            </ProductReveal>
          </div>
        )}
        {/* Produse similare */}
        {related.length > 0 && (
          <section className="mt-16 md:mt-24 lg:mt-28 border-t border-[#DEDAD4] pt-12 md:pt-16">

            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8 md:mb-12">

              <div>

                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-px bg-[#C8732D]" />

                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#A65A25]">
                    Mai multă inspirație
                  </span>
                </div>

                <h2 className="text-[30px] md:text-[44px] font-medium tracking-[-0.045em] leading-tight">
                  Descoperă și alte variante.
                </h2>

              </div>

              <Link
                href={`/produse?cat=${product.category}`}
                className="inline-flex items-center gap-5 text-sm border-b border-[#242424] pb-2 self-start md:self-auto hover:text-[#A65A25]"
              >
                Vezi categoria
                <ArrowUpRight size={17} />
              </Link>

            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-8 md:gap-x-6">

              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/produse/${item.slug}`}
                  className="group block min-w-0"
                >

                  <div className="relative aspect-[4/5] overflow-hidden bg-white">

                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1023px) 50vw, 25vw"
                      className="object-contain transition-transform duration-700 group-hover:scale-[1.045]"
                    />

                    {item.badge && (
                      <span className="absolute top-3 left-3 bg-[#242424] text-white px-2 py-1 text-[9px] uppercase tracking-wider">
                        {item.badge}
                      </span>
                    )}

                    <div className="absolute bottom-3 right-3 w-9 h-9 md:w-11 md:h-11 flex items-center justify-center rounded-full bg-[#F8F7F4] group-hover:bg-[#242424] group-hover:text-white transition-colors">
                      <ArrowUpRight
                        size={18}
                        strokeWidth={1.4}
                      />
                    </div>

                  </div>

                  <div className="pt-4">

                    <p className="text-[9px] md:text-[10px] uppercase tracking-wider text-neutral-500">
                      {currentCategoryLabel}
                    </p>

                    <h3 className="mt-2 text-sm md:text-lg font-medium leading-snug group-hover:text-[#A65A25] transition-colors">
                      {item.title}
                    </h3>

                    <div className="mt-4 border-t border-[#DEDAD4] pt-3 flex items-center justify-between">

                      <span className="text-xs text-neutral-500">
                        Vezi detalii
                      </span>

                      <ArrowUpRight size={14} />

                    </div>

                  </div>

                </Link>
              ))}

            </div>

          </section>
        )}

        {/* Consultanta */}
        <section className="mt-16 md:mt-24 bg-[#242424] text-white px-6 py-10 md:px-12 md:py-14 lg:px-16">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">

            <div>

              <p className="text-[10px] uppercase tracking-[0.18em] text-white/50 mb-4">
                Consultanță TERAHAUS
              </p>

              <h2 className="text-[30px] md:text-[44px] font-medium tracking-[-0.04em] leading-tight">
                Ai nevoie de ajutor?
              </h2>

              <p className="mt-4 max-w-xl text-sm md:text-base leading-relaxed text-white/65">
                Te ajutăm să alegi materialele potrivite
                și să estimezi necesarul pentru proiectul tău.
              </p>

            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-8 bg-white text-[#242424] px-6 py-4 text-sm font-medium hover:bg-[#C8732D] hover:text-white transition-colors"
            >
              Discută cu noi
              <ArrowUpRight size={18} />
            </a>

          </div>

        </section>

      </div>

    </main>
  )
}
