
import {
  Award,
  Package,
  Truck,
  MessageCircle,
} from "lucide-react"

const benefits = [
  {
    icon: Award,
    title: "Calitate premium",
    description: "Materiale atent selecționate",
  },
  {
    icon: Package,
    title: "Stoc propriu",
    description: "Produse disponibile din stoc",
  },
  {
    icon: Truck,
    title: "Livrare națională",
    description: "Oriunde în România",
  },
  {
    icon: MessageCircle,
    title: "Consultanță gratuită",
    description: "Te ajutăm să alegi corect",
  },
]

export default function BenefitsBar() {
  return (
    <section
      aria-label="Avantajele TERAHAUS"
      className="bg-white text-[#242424] border-y border-[#EAE5DE] py-10 md:py-14 lg:py-16"
    >

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-16 xl:px-20">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 lg:gap-y-0">

          {benefits.map((benefit, index) => {
            const Icon = benefit.icon

            return (
              <div
                key={benefit.title}
                className={`group flex flex-col items-center text-center px-3 md:px-6 ${
                  index !== 0
                    ? "lg:border-l lg:border-[#EAE5DE]"
                    : ""
                }`}
              >

                {/* Pictograma */}
                <div className="mb-4 md:mb-5">

                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.3}
                    className="w-8 h-8 md:w-10 md:h-10 text-[#242424] group-hover:text-[#C8732D] transition-colors duration-300"
                  />

                </div>

                {/* Titlu */}
                <h3 className="text-[13px] sm:text-[15px] lg:text-base font-medium tracking-tight">
                  {benefit.title}
                </h3>

                {/* Descriere */}
                <p className="mt-2 text-[11px] sm:text-xs lg:text-sm text-neutral-500 leading-relaxed">
                  {benefit.description}
                </p>

              </div>
            )
          })}

        </div>

      </div>

    </section>
  )
}
