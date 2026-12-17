
import HeroSlider from "@/components/home/HeroSlider"
import BenefitsBar from "@/components/home/BenefitsBar"
import CategoryGrid from "@/components/home/CategoryGrid"
import InspirationGrid from "@/components/home/InspirationGrid"
import SocialMedia from "@/components/home/SocialMedia"
import Link from "next/link"

export default function Home() {
  return (
    <>
      <HeroSlider />

      <CategoryGrid />

      <BenefitsBar />

      <InspirationGrid />

      {/* Despre TERAHAUS */}
      <section className="bg-[#EAE5DE] text-[#242424] py-16 md:py-24 lg:py-28">

        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 xl:px-20">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center">

            <div>

              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-[#C8732D]" />

                <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#A65A25] font-medium">
                  Despre TERAHAUS
                </span>
              </div>

              <h2 className="text-[38px] md:text-[52px] lg:text-[64px] font-medium leading-[1.08] tracking-[-0.045em]">
                Mai mult decât
                <br />
                materiale.
              </h2>

            </div>

            <div>

              <p className="text-base md:text-lg leading-relaxed text-neutral-700">
                Credem în spații construite cu atenție la fiecare
                detaliu. În materiale care îmbină estetica,
                funcționalitatea și durabilitatea.
              </p>

              <p className="mt-5 text-sm md:text-base leading-relaxed text-neutral-600">
                TERAHAUS aduce împreună soluții contemporane
                pentru amenajări interioare și exterioare,
                de la riflaje decorative și deck WPC până
                la suprafețe cu texturi naturale.
              </p>

              <Link
                href="/despre"
                className="group inline-flex items-center gap-8 border-b border-neutral-400 pb-2 mt-8 text-sm font-medium hover:text-[#A65A25] hover:border-[#A65A25] transition-colors"
              >
                Descoperă povestea noastră

                <span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* Consultanta si oferta */}
      <section className="bg-[#242424] text-white py-16 md:py-24 lg:py-28">

        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 xl:px-20">

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">

            <div>

              <div className="flex items-center gap-3 mb-6">

                <span className="w-8 h-px bg-[#C8732D]" />

                <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/60">
                  De la idee la realitate
                </span>

              </div>

              <h2 className="text-[38px] md:text-[56px] lg:text-[72px] font-medium leading-[1.08] tracking-[-0.045em]">
                Ai un proiect
                <br />
                în minte?
              </h2>

              <p className="mt-6 max-w-lg text-sm md:text-lg leading-relaxed text-white/65">
                Te ajutăm să alegi materialele potrivite
                și să transformi ideile în spații
                care te reprezintă.
              </p>

            </div>

            <div className="flex flex-col sm:flex-row gap-3">

              <a
                href="https://wa.me/40727608654?text=Bun%C4%83!%20A%C8%99%20dori%20o%20ofert%C4%83%20pentru%20proiectul%20meu."
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-8 bg-white text-[#242424] hover:bg-[#C8732D] hover:text-white transition-colors px-7 py-4 text-sm font-medium"
              >
                Discută cu noi

                <span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center border border-white/40 px-7 py-4 text-sm font-medium hover:bg-white hover:text-[#242424] transition-colors"
              >
                Contact
              </Link>

            </div>

          </div>

        </div>

      </section>

      <SocialMedia />

    </>
  )
}
