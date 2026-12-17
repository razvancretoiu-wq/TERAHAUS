import Image from "next/image"
import Link from "next/link"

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

export default function CategoryGrid() {
  return (
    <section className="w-full px-4 md:px-8 lg:px-12 py-10 md:py-16">

      <div className="mb-8 md:mb-10 text-center">
        <h2 className="text-2xl md:text-4xl font-medium tracking-tight">
          Descoperă colecțiile noastre
        </h2>

        <p className="mt-3 text-sm md:text-base text-neutral-500">
          Design contemporan. Materiale durabile.
        </p>
      </div>

      <div className="grid grid-cols-4 lg:grid-cols-5 gap-x-3 gap-y-5 md:gap-x-5">

        {categories.map((category, index) => (
          <Link
            key={category.title}
            href={category.href}
            className={`group block col-span-2 lg:col-span-1 ${
              index === categories.length - 1
                ? "col-start-2 lg:col-start-auto"
                : ""
            }`}
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
              <Image
                src={category.image}
                alt={category.title}
                fill
                sizes="(max-width: 1023px) 50vw, 20vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            <div className="flex items-center justify-between gap-2 py-4">
              <h3 className="text-sm md:text-lg font-medium">
                {category.title}
              </h3>

              <span
                aria-hidden="true"
                className="text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                ↗
              </span>
            </div>
          </Link>
        ))}

      </div>
    </section>
  )
}