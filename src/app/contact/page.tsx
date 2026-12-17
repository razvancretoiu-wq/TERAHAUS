
import type { Metadata } from "next"
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Navigation,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Contact | TERAHAUS",
  description:
    "Contactează TERAHAUS pentru oferte, mostre și consultanță. Ne găsești în Splaiul Unirii nr. 845, Sector 3, București.",
}

const mapsUrl =
  "https://maps.app.goo.gl/1roJXZvA56bSEjkEA"

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=Splaiul+Unirii+845+Sector+3+Bucuresti+Romania"

const mapEmbedUrl =
  "https://maps.google.com/maps?q=Splaiul%20Unirii%20845%2C%20Sector%203%2C%20Bucuresti%2C%20Romania&t=&z=16&ie=UTF8&iwloc=&output=embed"

const whatsappUrl =
  "https://wa.me/40727608654?text=" +
  encodeURIComponent(
    "Bună! Aș dori mai multe informații despre produsele TERAHAUS."
  )

export default function ContactPage() {
  return (
    <main className="bg-[#F8F7F4] text-[#242424]">

      {/* Header pagina */}
      <section className="pt-14 md:pt-20 lg:pt-28 pb-12 md:pb-16">

        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 xl:px-20">

          <div className="flex items-center gap-3 mb-6">

            <span className="w-8 h-px bg-[#C8732D]" />

            <span className="text-[11px] uppercase tracking-[0.2em] text-[#A65A25] font-medium">
              Contact TERAHAUS
            </span>

          </div>

          <h1 className="text-[40px] sm:text-[52px] lg:text-[76px] leading-[1.08] tracking-[-0.045em] font-medium">

            Hai să construim
            <br className="hidden sm:block" />
            {" "}împreună.

          </h1>

          <p className="mt-6 max-w-xl text-sm md:text-base leading-relaxed text-neutral-500">

            De la prima idee până la ultimul detaliu,
            suntem aici pentru proiectul tău.
            Contactează-ne pentru oferte, mostre și consultanță.

          </p>

        </div>

      </section>

      {/* Contact si consultanta */}
      <section className="pb-16 md:pb-24">

        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 xl:px-20">

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20">

            {/* Informatii contact */}
            <div className="flex flex-col justify-center">

              {/* Adresa */}
              <div className="flex items-start gap-5 py-7 border-b border-[#DEDAD4]">

                <MapPin
                  size={28}
                  strokeWidth={1.3}
                  className="shrink-0 mt-1"
                  aria-hidden="true"
                />

                <div>

                  <h2 className="text-lg font-medium mb-2">
                    Vizitează-ne
                  </h2>

                  <p className="text-sm text-neutral-500 mb-1">
                    Punct de lucru TERAHAUS
                  </p>

                  <p className="text-base leading-relaxed">
                    Splaiul Unirii nr. 845
                    <br />
                    Sector 3, București, România
                  </p>

                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 text-sm text-[#A65A25] hover:text-[#242424] transition-colors"
                  >

                    Obține indicații

                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                  </a>

                </div>

              </div>

              {/* Telefon */}
              <div className="flex items-start gap-5 py-7 border-b border-[#DEDAD4]">

                <Phone
                  size={27}
                  strokeWidth={1.3}
                  className="shrink-0 mt-1"
                  aria-hidden="true"
                />

                <div>

                  <h2 className="text-lg font-medium mb-2">
                    Sună-ne
                  </h2>

                  <a
                    href="tel:+40727608654"
                    className="text-base md:text-lg hover:text-[#C8732D] transition-colors"
                  >
                    +40 727 608 654
                  </a>

                  <p className="mt-2 text-sm text-neutral-500">
                    Informații despre produse și comenzi.
                  </p>

                </div>

              </div>

              {/* Email */}
              <div className="flex items-start gap-5 py-7">

                <Mail
                  size={27}
                  strokeWidth={1.3}
                  className="shrink-0 mt-1"
                  aria-hidden="true"
                />

                <div className="min-w-0">

                  <h2 className="text-lg font-medium mb-2">
                    Scrie-ne
                  </h2>

                  <a
                    href="mailto:contact@terahaus.ro"
                    className="text-base md:text-lg break-words hover:text-[#C8732D] transition-colors"
                  >
                    contact@terahaus.ro
                  </a>

                  <p className="mt-2 text-sm text-neutral-500">
                    Solicitări de ofertă și colaborări.
                  </p>

                </div>

              </div>

            </div>

            {/* Card consultanta */}
            <div className="bg-[#EAE5DE] p-8 sm:p-12 lg:p-14 flex flex-col justify-center">

              <MessageCircle
                size={46}
                strokeWidth={1.2}
                className="mb-8"
                aria-hidden="true"
              />

              <span className="text-[11px] uppercase tracking-[0.18em] text-[#A65A25] font-medium mb-5">
                Consultanță gratuită
              </span>

              <h2 className="text-3xl md:text-4xl xl:text-5xl font-medium tracking-[-0.04em] leading-tight">

                Ai un proiect
                <br />
                în minte?

              </h2>

              <p className="mt-6 text-sm md:text-base leading-relaxed text-neutral-600">

                Trimite-ne dimensiunile, fotografiile sau
                ideile tale. Te ajutăm să alegi materialele
                potrivite pentru proiectul tău.

              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 flex items-center justify-between gap-4 bg-[#242424] text-white px-6 py-4 text-sm font-medium hover:bg-[#C8732D] transition-colors duration-300"
              >

                Discută pe WhatsApp

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.5}
                  className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />

              </a>

              <a
                href="mailto:contact@terahaus.ro?subject=Solicitare%20oferta%20TERAHAUS"
                className="mt-3 flex items-center justify-between gap-4 border border-[#242424]/30 px-6 py-4 text-sm font-medium hover:border-[#242424] hover:bg-white/40 transition-colors"
              >

                Solicită ofertă prin e-mail

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.5}
                  className="shrink-0"
                  aria-hidden="true"
                />

              </a>

            </div>

          </div>

        </div>

      </section>

      {/* Locatie Google Maps */}
      <section className="bg-white py-14 md:py-20 lg:py-24 border-y border-[#EAE5DE]">

        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 xl:px-20">

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">

            <div>

              <div className="flex items-center gap-3 mb-4">

                <span className="w-8 h-px bg-[#C8732D]" />

                <span className="text-[11px] uppercase tracking-[0.2em] text-[#A65A25]">
                  Locația noastră
                </span>

              </div>

              <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.04em]">
                Ne găsești aici.
              </h2>

              <p className="mt-3 text-sm text-neutral-500">
                Splaiul Unirii nr. 845, Sector 3, București
              </p>

            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium hover:text-[#C8732D] transition-colors"
            >

              Deschide Google Maps

              <ArrowUpRight
                size={17}
                strokeWidth={1.5}
                aria-hidden="true"
              />

            </a>

          </div>

          {/* Harta interactiva */}
          <div className="w-full h-[340px] md:h-[450px] lg:h-[520px] bg-[#EAE5DE] overflow-hidden">

            <iframe
              src={mapEmbedUrl}
              title="Locația TERAHAUS - Splaiul Unirii 845"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

          </div>

          {/* Bara sub harta */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mt-5">

            <div className="flex items-center gap-3 text-sm text-neutral-600">

              <MapPin
                size={20}
                strokeWidth={1.5}
                className="text-[#C8732D] shrink-0"
                aria-hidden="true"
              />

              TERAHAUS — Punct de lucru București

            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#242424] text-white px-6 py-3.5 text-sm hover:bg-[#C8732D] transition-colors"
            >

              <Navigation
                size={17}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              Obține indicații de orientare

            </a>

          </div>

        </div>

      </section>

      {/* Date juridice */}
      <section className="py-14 md:py-20 bg-[#F8F7F4]">

        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 xl:px-20">

          <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-8">
            Datele companiei
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            <div>

              <p className="text-xs uppercase tracking-wider text-neutral-500 mb-2">
                Denumire
              </p>

              <p className="text-sm font-medium">
                TERAHAUS S.R.L.
              </p>

            </div>

            <div>

              <p className="text-xs uppercase tracking-wider text-neutral-500 mb-2">
                Cod fiscal
              </p>

              <p className="text-sm font-medium">
                RO52952004
              </p>

            </div>

            <div>

              <p className="text-xs uppercase tracking-wider text-neutral-500 mb-2">
                Registrul Comerțului
              </p>

              <p className="text-sm font-medium break-words">
                J2025089737007
              </p>

            </div>

            <div>

              <p className="text-xs uppercase tracking-wider text-neutral-500 mb-2">
                Punct de lucru
              </p>

              <p className="text-sm font-medium leading-relaxed">
                Splaiul Unirii nr. 845
                <br />
                Sector 3, București
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}
