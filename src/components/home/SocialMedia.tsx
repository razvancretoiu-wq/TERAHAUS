
import { ArrowUpRight } from "lucide-react"

const socials = [
  {
    name: "Instagram",
    username: "@terahaus.ro",
    href: "https://www.instagram.com/terahaus.ro/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-7 w-7 md:h-9 md:w-9"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle
          cx="17.5"
          cy="6.5"
          r="1"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    ),
  },
  {
    name: "TikTok",
    username: "@terahaus",
    href: "https://www.tiktok.com/@terahaus",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-7 w-7 md:h-9 md:w-9"
        aria-hidden="true"
      >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2-2.75V9.4a6.33 6.33 0 1 0 5.45 6.27V8.73a8.16 8.16 0 0 0 4.77 1.52V6.81a4.85 4.85 0 0 1-1-.12Z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    username: "TeraHaus",
    href: "https://www.facebook.com/p/TeraHaus-61583745029158/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-7 w-7 md:h-9 md:w-9"
        aria-hidden="true"
      >
        <path d="M13.5 22v-9h3l.5-3.5h-3.5V7.25c0-1 .28-1.75 1.8-1.75H17V2.14A22.6 22.6 0 0 0 14.35 2C11.72 2 10 3.6 10 6.55V9.5H7V13h3v9h3.5Z" />
      </svg>
    ),
  },
]

export default function SocialMedia() {
  return (
    <section className="bg-[#F8F7F4] text-[#242424] py-14 md:py-20 lg:py-24">

      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 xl:px-20">

        {/* Titlu sectiune */}
        <div className="mb-9 md:mb-12">

          <div className="flex items-center gap-3 mb-5">

            <span className="w-8 h-px bg-[#C8732D]" />

            <span className="text-[11px] uppercase tracking-[0.2em] text-[#A65A25] font-medium">
              Comunitatea TERAHAUS
            </span>

          </div>

          <h2 className="text-[32px] sm:text-[40px] lg:text-[54px] font-medium tracking-[-0.045em] leading-[1.12]">

            Inspirație dincolo
            <br className="hidden md:block" />
            {" "}de materiale.

          </h2>

          <p className="mt-5 max-w-xl text-sm md:text-base leading-relaxed text-neutral-500">

            Descoperă idei, amenajări și noutăți din universul
            TERAHAUS. Urmărește-ne pentru inspirație în
            fiecare proiect.

          </p>

        </div>

        {/* Retele sociale */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5 lg:gap-6">

          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Urmărește TERAHAUS pe ${social.name}`}
              className="group relative flex md:flex-col items-center md:items-start gap-5 md:gap-10 border border-[#DEDAD4] bg-white p-5 md:p-8 lg:p-10 hover:bg-[#242424] hover:text-white hover:border-[#242424] transition-colors duration-300"
            >

              {/* Pictograma */}
              <div className="shrink-0">
                {social.icon}
              </div>

              {/* Nume si username */}
              <div className="flex-1">

                <h3 className="text-base md:text-xl lg:text-2xl font-medium tracking-tight">
                  {social.name}
                </h3>

                <p className="mt-1 md:mt-2 text-xs md:text-sm text-neutral-500 group-hover:text-white/60 transition-colors">
                  {social.username}
                </p>

              </div>

              {/* Sageata */}
              <ArrowUpRight
                size={21}
                strokeWidth={1.4}
                className="shrink-0 md:absolute md:top-8 md:right-8 lg:top-10 lg:right-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              />

            </a>
          ))}

        </div>

      </div>

    </section>
  )
}
