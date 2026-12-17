export type ProductCategory =
  | "riflaje-exterior"
  | "riflaje-interior"
  | "deck"
  | "deck-wpc"
  | "panouri-decorative"
  | "piatra-flexibila"
  | "accesorii"

export type Product = {
  title: string
  slug: string
  category: ProductCategory
  image: string
  images: string[]
  badge?: string
  active?: boolean
  short: string
  features: string[]
}

export const products: Product[] = [
  {
    title: "Riflaj WPC Coextrudat – NEGRU",
    slug: "riflaj-wpc-coextrudat-negru",
    category: "riflaje-exterior",
    image: "/p20.jpg",
    images: ["/p20.jpg"],
    badge: "Nou",
    short:
      "Riflaj WPC premium coextrudat, generația a II-a, în finisaj Negru, potrivit pentru placarea fațadelor, pereților, tavanelor și gardurilor la exterior.",
    features: [
      "Dimensiuni: 2900 × 220 × 26 mm",
      "Culoare: Negru",
      "Generația II – Coextrudat",
      "Textură premium",
      "Rezistență ridicată la UV",
      "Rezistență la umezeală și intemperii",
      "Întreținere redusă",
      "Potrivit pentru fațade, pereți, tavane și garduri",
    ],
  },

  {
    title: "Riflaj WPC Coextrudat – Walnut Color",
    slug: "riflaj-wpc-coextrudat-walnut-color",
    category: "riflaje-exterior",
    image: "/p4.jpg",
    images: ["/p4.jpg", "/p4-2.jpg"],
    short:
      "Riflaj WPC premium, coextrudat, generația a II-a, potrivit pentru placarea pereților, tavanelor și gardurilor la exterior.",
    features: [
      "Dimensiuni: 2900 × 220 × 26 mm",
      "Textură premium",
      "Rezistență UV",
    ],
  },

  {
    title: "Riflaj WPC Coextrudat – Blue Gray",
    slug: "riflaj-wpc-coextrudat-blue-gray",
    category: "riflaje-exterior",
    image: "/p5.jpg",
    images: ["/p5.jpg", "/p5-2.jpg"],
    short:
      "Riflaj WPC premium, coextrudat, generația a II-a, potrivit pentru placarea pereților, tavanelor și gardurilor la exterior.",
    features: [
      "Dimensiuni: 2900 × 220 × 26 mm",
      "Textură premium",
      "Rezistență UV",
    ],
  },

  {
    title: "Riflaj WPC – Coffee Brown",
    slug: "riflaj-wpc-coffee-brown",
    category: "riflaje-exterior",
    image: "/p6.jpg",
    images: ["/p6.jpg", "/p6-2.jpg"],
    short:
      "Riflaj WPC premium, prima generație, potrivit pentru placarea pereților, tavanelor și gardurilor la exterior.",
    features: [
      "Dimensiuni: 2900 × 220 × 26 mm",
      "Textură premium",
      "Rezistență UV",
    ],
  },

  {
    title: "Riflaj WPC – Light Gray",
    slug: "riflaj-wpc-light-gray",
    category: "riflaje-exterior",
    image: "/p7.jpg",
    images: ["/p7.jpg", "/p7-2.jpg"],
    short:
      "Riflaj WPC premium, prima generație, potrivit pentru placarea pereților, tavanelor și gardurilor la exterior.",
    features: [
      "Dimensiuni: 2900 × 220 × 26 mm",
      "Textură premium",
      "Rezistență UV",
    ],
  },

  {
    title: "Profil Colțar – Pearl White",
    slug: "profil-coltar-pearl-white",
    category: "accesorii",
    image: "/p8.jpg",
    images: ["/p8.jpg"],
    short:
      "Profil colțar pentru finisarea curată a marginilor și îmbinărilor.",
    features: [
      "Dimensiuni: 2900 × 25 × 25 mm",
      "Compatibilitate",
      "Durabilitate",
    ],
  },

  {
    title: "Profil Colțar – Stejar Noir",
    slug: "profil-coltar-stejar-noir",
    category: "accesorii",
    image: "/p9.jpg",
    images: ["/p9.jpg"],
    short:
      "Profil colțar pentru finisarea curată a marginilor și îmbinărilor.",
    features: [
      "Dimensiuni: 2900 × 25 × 25 mm",
      "Compatibilitate",
      "Durabilitate",
    ],
  },

  {
    title: "Profil Colțar – Grey Oak",
    slug: "profil-coltar-grey-oak",
    category: "accesorii",
    image: "/p10.jpg",
    images: ["/p10.jpg"],
    short:
      "Profil colțar pentru finisarea curată a marginilor și îmbinărilor.",
    features: [
      "Dimensiuni: 2900 × 25 × 25 mm",
      "Compatibilitate",
      "Durabilitate",
    ],
  },
]
