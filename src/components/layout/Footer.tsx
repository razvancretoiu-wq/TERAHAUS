
import Link from "next/link"
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Navigation,
} from "lucide-react"

const collections = [
  {
    title: "Riflaje exterior",
    href: "/produse?cat=riflaje-exterior",
  },
  {
    title: "Riflaje interior",
    href: "/produse?cat=riflaje-interior",
  },
  {
    title: "Deck WPC",
    href: "/produse?cat=deck",
  },
  {
    title: "Piatră flexibilă",
    href: "/produse?cat=piatra-flexibila",
  },
  {
    title: "Accesorii",
    href: "/produse?cat=accesorii",
  },
]

const navigation = [
  { title: "Acasă", href: "/" },
  { title: "Toate produsele", href: "/produse" },
  { title: "Despre noi", href: "/despre" },
  { title: "Contact", href: "/contact" },
]

const mapsUrl =
  "https://maps.app.goo.gl/1roJXZvA56bSEjkEA"

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=Splaiul+Unirii+845+Bucuresti"

const whatsappUrl =
  "https://wa.me/40727608654"

export default function Footer() {
  return (
    <footer className="bg-[#242424] text-white pt-14 md:pt-20 lg:pt-24 pb-8">

      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 xl:px-20">

        {/* Identitate brand */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-10 md:pb-14 border-b border-white/15">

          <div>

            <Link
              href="/"
              aria-label="TERAHAUS - Acasă"
              className="inline-block text-[clamp(2.5rem,8vw,6.5rem)] font-semibold tracking-[-0.065em] leading-none"
            >
              TERAHAUS
            </Link>

            <p className="mt-4 text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/55">
              DURABIL · FUNCȚIONAL · ESTETIC · NATURAL
            </p>

          </div>

          <div className="lg:text-right">

            <p className="text-xl md:text-2xl lg:text-3xl font-medium tracking-tight">
              Spații care te reprezintă.
            </p>

            <p className="mt-2 text-xs md:text-sm text-white/50">
              Designed for modern living.
            </p>

          </div>

        </div>

        {/* Coloane footer */}
        <div className="grid grid-cols-2 lg:grid-cols-[1fr_0.85fr_1.2fr_1.4fr] gap-x-6 gap-y-10 lg:gap-8 xl:gap-12 py-10 md:py-14">

          {/* Colectii */}
          <div>

            <h3 className="text-sm md:text-base font-medium mb-6">
              Colecții
            </h3>

            <ul className="space-y-3.5">

              {collections.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[13px] md:text-sm text-white/65 hover:text-white transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}

            </ul>

          </div>

          {/* Navigare */}
          <div>

            <h3 className="text-sm md:text-base font-medium mb-6">
              Explorează
            </h3>

            <ul className="space-y-3.5">

              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[13px] md:text-sm text-white/65 hover:text-white transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}

            </ul>

          </div>

          {/* Date companie */}
          <div className="min-w-0 col-span-2 lg:col-span-1 border-t border-white/15 pt-8 lg:border-0 lg:pt-0">

            <h3 className="text-sm md:text-base font-medium mb-6">
              Datele companiei
            </h3>

            <div className="space-y-3 text-[13px] md:text-sm text-white/65 leading-relaxed">

              <p className="text-white font-medium">
                TERAHAUS S.R.L.
              </p>

              <p>
                CIF: RO52952004
              </p>

              <p className="break-words">
                Reg. Com.: J2025089737007
              </p>

            </div>

          </div>

          {/* Contact si locatie */}
          <div className="min-w-0 col-span-2 lg:col-span-1 border-t border-white/15 pt-8 lg:border-0 lg:pt-0">

            <h3 className="text-sm md:text-base font-medium mb-6">
              Contact și locație
            </h3>

            <div className="space-y-5">

              {/* Adresa punctului de lucru */}
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 text-sm text-white/70 hover:text-white transition-colors"
              >

                <MapPin
                  size={21}
                  strokeWidth={1.5}
                  className="shrink-0 mt-0.5 text-[#C8732D]"
                  aria-hidden="true"
                />

                <div className="leading-relaxed">

                  <span className="block text-white font-medium mb-1">
                    Punct de lucru
                  </span>

                  <span className="block">
                    Splaiul Unirii nr. 845
                  </span>

                  <span className="block">
                    Sector 3, București
                  </span>

                  <span className="block">
                    România
                  </span>

                  <span className="inline-flex items-center gap-1 mt-2 text-xs text-[#D99A65] group-hover:text-white transition-colors">
                    Vezi pe Google Maps
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </span>

                </div>

              </a>

              {/* Telefon */}
              <a
                href="tel:+40727608654"
                className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors"
              >

                <Phone
                  size={17}
                  strokeWidth={1.5}
                  className="shrink-0"
                  aria-hidden="true"
                />

                +40 727 608 654

              </a>

              {/* Email */}
              <a
                href="mailto:contact@terahaus.ro"
                className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors"
              >

                <Mail
                  size={17}
                  strokeWidth={1.5}
                  className="shrink-0"
                  aria-hidden="true"
                />

                <span className="break-all">
                  contact@terahaus.ro
                </span>

              </a>

            </div>

            {/* Indicatii de orientare */}
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 flex items-center justify-between gap-3 border border-white/30 px-4 py-3.5 text-xs font-medium hover:bg-white hover:text-[#242424] transition-colors duration-300"
            >

              <span className="flex items-center gap-3">

                <Navigation
                  size={17}
                  strokeWidth={1.5}
                  className="shrink-0"
                  aria-hidden="true"
                />

                Obține indicații

              </span>

              <ArrowUpRight
                size={17}
                strokeWidth={1.5}
                className="shrink-0"
                aria-hidden="true"
              />

            </a>

            {/* WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-3 flex items-center justify-between gap-3 border border-white/30 px-4 py-3.5 text-xs font-medium hover:bg-white hover:text-[#242424] transition-colors duration-300"
            >

              <span className="flex items-center gap-3">

                <MessageCircle
                  size={17}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                WhatsApp

              </span>

              <ArrowUpRight
                size={17}
                strokeWidth={1.5}
                aria-hidden="true"
              />

            </a>

          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-white/15 pt-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

          <p className="text-[11px] md:text-xs text-white/50 leading-relaxed">
            © {new Date().getFullYear()} TERAHAUS.
            Toate drepturile rezervate.
          </p>

          <p className="text-[11px] md:text-xs text-white/50">
            Materiale pentru arhitectura contemporană.
          </p>

        </div>

      </div>

    </footer>
  )
}
