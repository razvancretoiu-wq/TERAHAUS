export type ProductCategory =
  | "panouri-decorative"
  | "deck"
  | "piatra-flexibila"
  | "riflaje-interior"
  | "riflaje-exterior"
  | "accesorii"

export type Product = {
  title: string
  slug: string
  category: ProductCategory
  image: string
  images: string[]
  badge?: string
  short: string
  features: string[]
  active?: boolean
}

export const products: Product[] = [
  {
    title: "Panou Decorativ Premium – Nuc Greenwood",
    slug: "panou-decorativ-premium-nuc-greenwood",
    category: "panouri-decorative",
    active: false,
    image: "/p19.jpg",
    images: ["/p19.jpg"],
    badge: "Premium",
    short:
      "Panou decorativ premium din WPC, cu finisaj Nuc Greenwood și aspect cald de lemn natural. Este ideal pentru amenajarea pereților de accent din living, dormitor, hol, birou, hotel sau spații comerciale.",
    features: [
      "Dimensiuni: 2900 × 1220 × 5 mm",
      "Material: WPC",
      "Culoare și finisaj: Nuc Greenwood",
      "Greutate: 12,8 kg/panou",
      "Montaj: direct pe perete cu adeziv tip silicon",
      "Debitare ușoară cu cutterul",
      "Rezistent la umezeală",
      "Ignifug",
      "Întreținere ușoară",
      "Potrivit pentru pereți și tavane",
      "Recomandat pentru living, dormitor, hol, baie și bucătărie",
      "Potrivit pentru birouri, hoteluri și spații comerciale",
      "Accesorii și profile decorative disponibile",
    ],
  },

  {
    title: "Panou Decorativ Premium – Imitație Marmură",
    slug: "panou-decorativ-premium-imitatie-marmura",
    category: "panouri-decorative",
    active: false,
    image: "/p18.jpg",
    images: ["/p18.jpg"],
    badge: "Popular",
    short:
      "Panou decorativ premium din WPC, cu finisaj inspirat de marmura naturală. Oferă un aspect elegant și rafinat și este potrivit pentru pereți de accent, băi, bucătării, livinguri, recepții, hoteluri și spații comerciale.",
    features: [
      "Dimensiuni: 2900 × 1220 × 5 mm",
      "Material: WPC",
      "Finisaj: Imitație marmură",
      "Greutate: 12,8 kg/panou",
      "Montaj: direct pe perete cu adeziv tip silicon",
      "Debitare ușoară cu cutterul",
      "Rezistent la umezeală",
      "Ignifug",
      "Întreținere ușoară",
      "Potrivit pentru pereți și tavane",
      "Recomandat pentru living, dormitor, hol, baie și bucătărie",
      "Potrivit pentru hoteluri, recepții și spații comerciale",
      "Accesorii și profile decorative disponibile",
    ],
  },

  {
    title: "Panou Decorativ Premium – Gri Antracit",
    slug: "panou-decorativ-premium-gri-antracit",
    category: "panouri-decorative",
    active: false,
    image: "/p17.jpg",
    images: ["/p17.jpg"],
    badge: "Premium",
    short:
      "Panou decorativ premium din WPC, în nuanță gri antracit, ideal pentru amenajări moderne, minimaliste sau industriale. Poate fi utilizat pentru placarea pereților și tavanelor în spații rezidențiale și comerciale.",
    features: [
      "Dimensiuni: 2900 × 1220 × 5 mm",
      "Material: WPC",
      "Culoare și finisaj: Gri antracit",
      "Greutate: 12,8 kg/panou",
      "Montaj: direct pe perete cu adeziv tip silicon",
      "Debitare ușoară cu cutterul",
      "Rezistent la umezeală",
      "Ignifug",
      "Întreținere ușoară",
      "Potrivit pentru pereți și tavane",
      "Recomandat pentru living, dormitor, hol, baie și bucătărie",
      "Potrivit pentru birouri și spații comerciale",
      "Accesorii și profile decorative disponibile",
    ],
  },

  {
    title: "Panou Decorativ Premium – Alb",
    slug: "panou-decorativ-premium-alb",
    category: "panouri-decorative",
    active: false,
    image: "/p14.jpg",
    images: ["/p14.jpg"],
    badge: "Premium",
    short:
      "Panou decorativ premium din WPC, cu finisaj alb, luminos și minimalist. Este ideal pentru transformarea rapidă a pereților și tavanelor din living, dormitor, hol, baie, bucătărie, birou sau spații comerciale.",
    features: [
      "Dimensiuni: 2900 × 1220 × 5 mm",
      "Material: WPC",
      "Culoare și finisaj: Alb",
      "Greutate: 12,8 kg/panou",
      "Montaj: direct pe perete cu adeziv tip silicon",
      "Debitare ușoară cu cutterul",
      "Rezistent la umezeală",
      "Ignifug",
      "Întreținere ușoară",
      "Potrivit pentru pereți și tavane",
      "Recomandat pentru living, dormitor, hol, baie și bucătărie",
      "Potrivit pentru birouri și spații comerciale",
      "Accesorii și profile decorative disponibile",
    ],
  },

  {
    title: "Panou Decorativ Premium – Imitație Piatră",
    slug: "panou-decorativ-premium-imitatie-piatra",
    category: "panouri-decorative",
    active: false,
    image: "/p15.jpg",
    images: ["/p15.jpg"],
    badge: "Premium",
    short:
      "Panou decorativ premium din WPC, cu finisaj inspirat de piatra naturală. Oferă pereților un aspect elegant și modern și este potrivit pentru pereți de accent, recepții, livinguri, holuri, băi, bucătării și spații comerciale.",
    features: [
      "Dimensiuni: 2900 × 1220 × 5 mm",
      "Material: WPC",
      "Finisaj: Imitație piatră",
      "Greutate: 12,8 kg/panou",
      "Montaj: direct pe perete cu adeziv tip silicon",
      "Debitare ușoară cu cutterul",
      "Rezistent la umezeală",
      "Ignifug",
      "Întreținere ușoară",
      "Potrivit pentru pereți și tavane",
      "Recomandat pentru living, dormitor, hol, baie și bucătărie",
      "Potrivit pentru birouri, recepții și spații comerciale",
      "Accesorii și profile decorative disponibile",
    ],
  },

  {
    title: "Panou Decorativ Premium – Imitație Țesătură",
    slug: "panou-decorativ-premium-imitatie-tesatura",
    category: "panouri-decorative",
    active: false,
    image: "/p16.jpg",
    images: ["/p16.jpg"],
    badge: "Premium",
    short:
      "Panou decorativ premium din WPC, cu finisaj care imită textura unei țesături elegante. Creează o atmosferă sofisticată și confortabilă, potrivită pentru dormitoare, livinguri, birouri, hoteluri și spații comerciale.",
    features: [
      "Dimensiuni: 2900 × 1220 × 5 mm",
      "Material: WPC",
      "Finisaj: Imitație țesătură",
      "Greutate: 12,8 kg/panou",
      "Montaj: direct pe perete cu adeziv tip silicon",
      "Debitare ușoară cu cutterul",
      "Rezistent la umezeală",
      "Ignifug",
      "Întreținere ușoară",
      "Potrivit pentru pereți și tavane",
      "Recomandat pentru living, dormitor, hol, baie și bucătărie",
      "Potrivit pentru birouri, hoteluri și spații comerciale",
      "Accesorii și profile decorative disponibile",
    ],
  },

  // DECK 1 - COFFEE BROWN
  {
    title:
      "Placă Deck Lemn Compozit (WPC) Coffee Brown – 146 × 25 × 2900 mm",
    slug: "placa-deck-wpc-coffee-brown-146x25x2900",
    category: "deck",
    active: true,
    image: "/p11-new.jpg",
    images: ["/p11-new.jpg", "/p11.jpg", "/p11-2.jpg"],
    badge: "Standard",
    short:
      "Placa Deck WPC Coffee Brown este o soluție elegantă și rezistentă pentru amenajarea teraselor, aleilor, balcoanelor, foișoarelor și altor spații exterioare. Aspectul cald, inspirat de lemnul natural, este completat de avantajele materialului compozit: întreținere redusă, stabilitate și rezistență excelentă la factorii de mediu.",
    features: [
      "Dimensiuni: 2900 × 146 × 25 mm",
      "Culoare: Coffee Brown",
      "Compoziție: 60% lemn, 30% HDPE, 10% aditivi",
      "Construcție: profil cu 4 goluri dreptunghiulare",
      "Greutate: 2,3 kg/ml",
      "Densitate: 713,5 kg/m³",
      "Absorbție apă (24h): 2,8%",
      "Umflare (24h): 0,4%",
      "Umflare la 100°C (2h): 0,08%",
      "Modul de elasticitate: 3387 N/mm²",
      "Rezistență la îndoire: 2654 MPa",
    ],
  },

  // DECK 2 - WALNUT COLOR
  {
    title:
      "Placă Deck WPC Coextrudat Gen. II Walnut Color – 150 × 22 × 2900 mm",
    slug: "placa-deck-wpc-coextrudat-walnut-color-150x22x2900",
    category: "deck",
    active: true,
    image: "/p13-new.jpg",
    images: ["/p13-new.jpg", "/p13.jpg", "/p13-2.jpg"],
    badge: "Premium",
    short:
      "Placa Deck WPC Coextrudat Generația II Walnut Color este soluția premium pentru terase, piscine, balcoane, foișoare și alte amenajări exterioare. Stratul protector coextrudat oferă o rezistență superioară la razele UV, pete, zgârieturi și umezeală, iar finisajul cu aspect natural de lemn păstrează un design elegant pentru mulți ani.",
    features: [
      "Dimensiuni: 2900 × 150 × 22 mm",
      "Culoare: Walnut Color",
      "Generația II – Coextrudat",
      "Compoziție: 60% fibre de lemn, 30% HDPE, 10% aditivi",
      "Greutate: 2,9 kg/ml",
      "Rezistență ridicată la UV",
      "Rezistență superioară la zgârieturi",
      "Rezistență la pete și umezeală",
      "Întreținere redusă",
      "Ideal pentru terase, piscine, alei, balcoane și foișoare",
    ],
  },

  // DECK 3 - LIGHT GRAY
  {
    title:
      "Placă Deck Lemn Compozit (WPC) Light Gray – 146 × 25 × 2900 mm",
    slug: "placa-deck-wpc-light-gray-146x25x2900",
    category: "deck",
    active: true,
    image: "/p12-new.jpg",
    images: ["/p12-new.jpg", "/p12.jpg", "/p12-2.jpg"],
    badge: "Standard",
    short:
      "Placa Deck WPC Light Gray oferă un design modern și elegant pentru terase, alei, piscine, foișoare și alte spații exterioare. Nuanța contemporană Light Gray se îmbină perfect cu arhitectura modernă, iar materialul compozit asigură durabilitate ridicată și întreținere minimă.",
    features: [
      "Dimensiuni: 2900 × 146 × 25 mm",
      "Culoare: Light Gray",
      "Compoziție: 60% lemn, 30% HDPE, 10% aditivi",
      "Construcție: profil cu 4 goluri dreptunghiulare",
      "Greutate: 2,3 kg/ml",
      "Densitate: 713,5 kg/m³",
      "Absorbție apă (24h): 2,8%",
      "Umflare (24h): 0,4%",
      "Umflare la 100°C (2h): 0,08%",
      "Modul de elasticitate: 3387 N/mm²",
      "Rezistență la îndoire: 2654 MPa",
    ],
  },
  // PIATRĂ FLEXIBILĂ

  {
    title: "Piatră Flexibilă – Travertin Alb Cald",
    slug: "piatra-flexibila-travertin-alb-cald",
    category: "piatra-flexibila",
    active: true,
    image: "/p21.jpg",
    images: ["/p21.jpg"],
    badge: "Nou",
    short:
      "Piatră flexibilă decorativă pentru amenajări interioare și exterioare, potrivită pentru placarea pereților, tavanelor, fațadelor și spațiilor cu umiditate ridicată.",
    features: [
      "Dimensiuni: 1200 × 600 mm",
      "Grosime: 3 mm",
      "Greutate: 3,2 kg/m²",
      "Utilizare: interior și exterior",
      "Rezistentă la apă",
      "Rezistentă UV",
      "Potrivită pentru baie",
      "Potrivită pentru fațade",
      "Potrivită pentru pereți și tavane",
    ],
  },

  {
    title: "Piatră Flexibilă – Marble White",
    slug: "piatra-flexibila-marble-white",
    category: "piatra-flexibila",
    active: true,
    image: "/p22.jpg",
    images: ["/p22.jpg"],
    badge: "Nou",
    short:
      "Piatră flexibilă decorativă pentru amenajări interioare și exterioare, potrivită pentru placarea pereților, tavanelor, fațadelor și spațiilor cu umiditate ridicată.",
    features: [
      "Dimensiuni: 1200 × 600 mm",
      "Grosime: 4 mm",
      "Greutate: 3,2 kg/m²",
      "Utilizare: interior și exterior",
      "Rezistentă la apă",
      "Rezistentă UV",
      "Potrivită pentru baie",
      "Potrivită pentru fațade",
      "Potrivită pentru pereți și tavane",
    ],
  },

  {
    title: "Piatră Flexibilă – Cristal Grey",
    slug: "piatra-flexibila-cristal-grey",
    category: "piatra-flexibila",
    active: true,
    image: "/p23.jpg",
    images: ["/p23.jpg"],
    badge: "Nou",
    short:
      "Piatră flexibilă decorativă pentru amenajări interioare și exterioare, potrivită pentru placarea pereților, tavanelor, fațadelor și spațiilor cu umiditate ridicată.",
    features: [
      "Dimensiuni: 1200 × 600 mm",
      "Grosime: 7 mm",
      "Greutate: 3,2 kg/m²",
      "Utilizare: interior și exterior",
      "Rezistentă la apă",
      "Rezistentă UV",
      "Potrivită pentru baie",
      "Potrivită pentru fațade",
      "Potrivită pentru pereți și tavane",
    ],
  },

  {
    title: "Piatră Flexibilă – Travertin Antracit",
    slug: "piatra-flexibila-travertin-antracit",
    category: "piatra-flexibila",
    active: true,
    image: "/p24.jpg",
    images: ["/p24.jpg"],
    badge: "Nou",
    short:
      "Piatră flexibilă decorativă pentru amenajări interioare și exterioare, potrivită pentru placarea pereților, tavanelor, fațadelor și spațiilor cu umiditate ridicată.",
    features: [
      "Dimensiuni: 1200 × 600 mm",
      "Grosime: 3 mm",
      "Greutate: 3,2 kg/m²",
      "Utilizare: interior și exterior",
      "Rezistentă la apă",
      "Rezistentă UV",
      "Potrivită pentru baie",
      "Potrivită pentru fațade",
      "Potrivită pentru pereți și tavane",
    ],
  },

  {
    title: "Piatră Flexibilă – Victoria White",
    slug: "piatra-flexibila-victoria-white",
    category: "piatra-flexibila",
    active: true,
    image: "/p25.jpg",
    images: ["/p25.jpg"],
    badge: "Nou",
    short:
      "Piatră flexibilă decorativă pentru amenajări interioare și exterioare, potrivită pentru placarea pereților, tavanelor, fațadelor și spațiilor cu umiditate ridicată.",
    features: [
      "Dimensiuni: 1200 × 600 mm",
      "Grosime: 4 mm",
      "Greutate: 3,2 kg/m²",
      "Utilizare: interior și exterior",
      "Rezistentă la apă",
      "Rezistentă UV",
      "Potrivită pentru baie",
      "Potrivită pentru fațade",
      "Potrivită pentru pereți și tavane",
    ],
  },
    // RIFLAJE INTERIOR

    {
    title: "Riflaj PVC - Stejar Noir",
    slug: "riflaj-pvc-stejar-noir",
    category: "riflaje-interior",
    active: true,
    image: "/images/products/riflaje-interior/stejar-noir/01.webp",
    images: [
      "/images/products/riflaje-interior/stejar-noir/01.webp",
      "/images/products/riflaje-interior/stejar-noir/02.webp",
      "/images/products/riflaje-interior/stejar-noir/03.webp",
      "/images/products/riflaje-interior/stejar-noir/04.webp",
    ],
    short:
      "Riflajul PVC Stejar Noir îmbină eleganța texturii naturale de stejar cu profunzimea contrastelor negre, oferind un finisaj sofisticat pentru amenajările interioare contemporane. Profilul tridimensional adaugă personalitate și ritm vizual suprafețelor, transformând pereții simpli în elemente decorative de impact. Materialul PVC oferă rezistență la umiditate, greutate redusă și întreținere ușoară, reprezentând o soluție practică și estetică pentru livinguri, dormitoare, holuri, birouri și spații comerciale.",
    features: [
      "Material: PVC",
      "Culoare: Stejar Noir",
      "Dimensiune: 2900 × 168 × 24 mm",
      "Lățime totală: 168 mm",
      "Grosime: 24 mm",
      "Finisaj decorativ cu aspect natural de lemn",
      "Profil tridimensional cu lamele decorative",
      "Rezistență la umiditate",
      "Greutate redusă",
      "Montaj simplu și rapid",
      "Curățare și întreținere ușoară",
      "Nu necesită vopsire sau lăcuire periodică",
      "Potrivit pentru spații rezidențiale și comerciale",
      "Utilizare: pereți, tavane și placări decorative interioare",
    ],
  },

  {
    title: "Riflaj WPC Premium – Sonoma Waves",
    slug: "riflaj-wpc-premium-sonoma-waves",
    category: "riflaje-interior",
    active: true,
    image: "/p26.jpg",
    images: ["/p26.jpg"],
    badge: "Nou",
    short:
      "Riflaj WPC premium Sonoma Waves, cu design modern și finisaj decorativ elegant, potrivit pentru placarea pereților și tavanelor la interior.",
    features: [
      "Dimensiuni: 2900 × 170 × 15 mm",
      "Finisaj: Sonoma Waves",
      "Utilizare: interior",
      "Potrivit pentru pereți și tavane",
      "Întreținere ușoară",
      "Montaj rapid",
    ],
  },

  {
    title: "Riflaj WPC Premium – Grey Oak",
    slug: "riflaj-wpc-grey-oak",
    category: "riflaje-interior",
    active: true,
    image: "/p3.jpg",
    images: ["/p3.jpg", "/p3-2.jpg"],
    badge: "Popular",
    short:
      "Riflaj WPC premium, cu aspect Grey Oak, potrivit pentru pereți decorativi și tavane interioare.",
    features: [
      "Dimensiuni: 2900 × 168 × 24 mm",
      "Întreținere ușoară",
      "Montaj rapid",
    ],
  },

  {
    title: "Riflaj WPC Premium – Sonoma Pin",
    slug: "riflaj-wpc-premium-sonoma-pin",
    category: "riflaje-interior",
    active: true,
    image: "/p27.jpg",
    images: ["/p27.jpg"],
    badge: "Nou",
    short:
      "Riflaj WPC premium Sonoma Pin, cu aspect cald inspirat de lemnul natural, ideal pentru amenajarea pereților și tavanelor la interior.",
    features: [
      "Dimensiuni: 2900 × 168 × 24 mm",
      "Finisaj: Sonoma Pin",
      "Utilizare: interior",
      "Potrivit pentru pereți și tavane",
      "Întreținere ușoară",
      "Montaj rapid",
    ],
  },

  {
    title: "Riflaj WPC Premium – Stejar Waves",
    slug: "riflaj-wpc-premium-stejar-waves",
    category: "riflaje-interior",
    active: true,
    image: "/p28.jpg",
    images: ["/p28.jpg"],
    badge: "Nou",
    short:
      "Riflaj WPC premium Stejar Waves, cu finisaj decorativ inspirat de lemnul de stejar, potrivit pentru amenajarea pereților și tavanelor la interior.",
    features: [
      "Dimensiuni: 2900 × 170 × 15 mm",
      "Finisaj: Stejar Waves",
      "Utilizare: interior",
      "Potrivit pentru pereți și tavane",
      "Întreținere ușoară",
      "Montaj rapid",
    ],
  },

  {
    title: "Riflaj WPC Premium – Pearl White",
    slug: "riflaj-wpc-pearl-white",
    category: "riflaje-interior",
    active: true,
    image: "/p2.jpg",
    images: ["/p2.jpg", "/p2-2.jpg"],
    badge: "Popular",
    short:
      "Riflaj WPC premium, cu finisaj Pearl White, ideal pentru interioare luminoase, moderne și elegante.",
    features: [
      "Dimensiuni: 2900 × 168 × 24 mm",
      "Întreținere ușoară",
      "Montaj rapid",
    ],
  },
  {
    title: "Riflaj WPC - Pin Teak",
    slug: "riflaj-wpc-pin-teak",
    category: "riflaje-exterior",
    active: true,
    image: "/images/products/riflaje-exterior/teak/01.webp",
    images: [
      "/images/products/riflaje-exterior/teak/01.webp",
      "/images/products/riflaje-exterior/teak/02.webp",
      "/images/products/riflaje-exterior/teak/03.webp",
      "/images/products/riflaje-exterior/teak/04.webp",
    ],
    badge: "Nou",
    short:
      "Riflajul WPC Pin Teak aduce căldura și naturalețea lemnului în arhitectura contemporană. Nuanța sa caldă, cu tonuri aurii și textură inspirată de lemnul natural, oferă luminozitate și personalitate amenajărilor exterioare. Profilul tridimensional creează un joc elegant de lumini și umbre, integrându-se armonios în combinație cu albul, antracitul, betonul și piatra naturală. O soluție versatilă pentru fațade, garduri și placări exterioare, care îmbină estetica naturală cu funcționalitatea materialelor compozite și întreținerea redusă.",
    features: [
      "Material: WPC – Generația I",
      "Culoare: Pin Teak",
      "Dimensiune: 2900 × 220 × 26 mm",
      "Lățime totală: 220 mm",
      "Lățime utilă: 200 mm",
      "Grosime: 26 mm",
      "Finisaj cu aspect natural de lemn",
      "Rezistență la umiditate și intemperii",
      "Întreținere redusă",
      "Utilizare: fațade, garduri, pereți și tavane exterioare",
    ],
  },
  {
    title: "Riflaj WPC Coextrudat - Dark Walnut",
    slug: "riflaj-wpc-coextrudat-dark-walnut",
    category: "riflaje-exterior",
    active: true,
    image: "/images/products/riflaje-exterior/dark-walnut/01.webp",
    images: [
      "/images/products/riflaje-exterior/dark-walnut/01.webp",
      "/images/products/riflaje-exterior/dark-walnut/02.webp",
      "/images/products/riflaje-exterior/dark-walnut/03.webp",
      "/images/products/riflaje-exterior/dark-walnut/04.webp",
    ],
    badge: "Nou",
    short:
      "Riflajul WPC coextrudat de generația a II-a Dark Walnut se remarcă prin nuanța profundă de nuc închis și textura rafinată, inspirată de lemnul natural. Tonurile calde și elegante oferă personalitate proiectelor arhitecturale contemporane, integrându-se armonios în combinație cu piatra naturală, betonul, sticla și elementele metalice. Profilul tridimensional accentuează profunzimea suprafețelor și creează un joc natural de lumini și umbre. Stratul protector coextrudat contribuie la rezistența materialului la radiațiile UV, umiditate și intemperii, fiind o soluție premium pentru amenajări exterioare durabile, estetice și cu întreținere redusă.",
    features: [
      "Material: WPC coextrudat – Generația II",
      "Culoare: Dark Walnut",
      "Dimensiune: 2800 × 220 × 26 mm",
      "Dimensiune: 2000 × 220 × 26 mm",
      "Lățime totală: 220 mm",
      "Lățime utilă: 200 mm",
      "Grosime: 26 mm",
      "Finisaj cu aspect natural de lemn",
      "Rezistență la radiațiile UV",
      "Rezistență la umiditate și intemperii",
      "Întreținere redusă",
      "Utilizare: fațade, garduri, pereți și tavane exterioare",
    ],
  },
    {
    title: "Riflaj WPC Coextrudat - Carbon Black",
    slug: "riflaj-wpc-coextrudat-negru",
    category: "riflaje-exterior",
    active: true,
    image: "/images/products/riflaje-exterior/negru/01.webp",
    images: [
      "/images/products/riflaje-exterior/negru/01.webp",
      "/images/products/riflaje-exterior/negru/02.webp",
      "/images/products/riflaje-exterior/negru/03.webp",
      "/images/products/riflaje-exterior/negru/04.webp",
    ],
    short:
      "Riflajul WPC coextrudat de generația a II-a Carbon Black redefinește eleganța arhitecturii contemporane printr-o nuanță intensă de negru și un finisaj rafinat, inspirat de textura naturală a lemnului. Profilul tridimensional accentuează liniile arhitecturale și creează contraste spectaculoase, fiind ideal pentru fațade moderne, garduri și placări exterioare. Stratul protector coextrudat contribuie la rezistența materialului la radiațiile UV, umiditate și intemperii, oferind un echilibru între estetică, funcționalitate și durabilitate.",
    features: [
      "Material: WPC coextrudat – Generația II",
      "Culoare: Carbon Black",
      "Dimensiune: 2900 × 220 × 26 mm",
      "Lățime totală: 220 mm",
      "Lățime utilă: 200 mm",
      "Grosime: 26 mm",
      "Finisaj cu aspect natural de lemn",
      "Rezistență la radiațiile UV",
      "Rezistență la umiditate și intemperii",
      "Întreținere redusă",
      "Utilizare: fațade, garduri, pereți și tavane exterioare",
    ],
  },

  {
    title: "Riflaj WPC Coextrudat – Walnut Color",
    slug: "riflaj-wpc-coextrudat-walnut-color",
    category: "riflaje-exterior",
    active: true,
    image: "/images/products/riflaje-exterior/walnut/01.webp",
    images: [
      "/images/products/riflaje-exterior/walnut/01.webp",
      "/images/products/riflaje-exterior/walnut/02.webp",
      "/images/products/riflaje-exterior/walnut/03.webp",
      "/images/products/riflaje-exterior/walnut/04.webp",
    ],
    short:
      "Riflajul WPC coextrudat de generația a II-a Walnut Color îmbină aspectul natural al lemnului de nuc cu avantajele materialelor compozite moderne. Finisajul premium și profilul tridimensional creează un joc elegant de lumini și umbre, oferind personalitate fațadelor, gardurilor și spațiilor exterioare. Stratul protector coextrudat contribuie la rezistența materialului la radiațiile UV, umiditate și intemperii. Este o soluție ideală pentru proiecte rezidențiale și comerciale, cu întreținere redusă și un design contemporan.",
    features: [
      "Material: WPC coextrudat – Generația II",
      "Culoare: Walnut Color",
      "Dimensiune: 2900 × 220 × 26 mm",
      "Dimensiune: 2800 × 220 × 26 mm",
      "Dimensiune: 2000 × 220 × 26 mm",
      "Lățime totală: 220 mm",
      "Lățime utilă: 200 mm",
      "Grosime: 26 mm",
      "Finisaj cu aspect natural de lemn",
      "Rezistență la radiațiile UV",
      "Rezistență la umiditate și intemperii",
      "Întreținere redusă",
      "Utilizare: fațade, garduri, pereți și tavane exterioare",
    ],
  },
  {
    title: "Riflaj WPC Coextrudat - Natural Beige",
    slug: "riflaj-wpc-coextrudat-natural-beige",
    category: "riflaje-exterior",
    active: true,
    image: "/images/products/riflaje-exterior/bej/01.webp",
    images: [
      "/images/products/riflaje-exterior/bej/01.webp",
      "/images/products/riflaje-exterior/bej/02.webp",
      "/images/products/riflaje-exterior/bej/03.webp",
      "/images/products/riflaje-exterior/bej/04.webp",
    ],
    badge: "Nou",
    short:
      "Riflajul WPC coextrudat de generația a II-a Natural Beige aduce naturalețe și rafinament arhitecturii contemporane. Nuanța caldă de bej, inspirată de lemnul natural, se integrează armonios în amenajările minimaliste, moderne și mediteraneene. Profilul tridimensional creează un joc elegant de lumini și umbre, iar stratul protector coextrudat contribuie la rezistența materialului la radiațiile UV, umiditate și intemperii. O soluție premium pentru proiecte rezidențiale și comerciale, cu întreținere redusă.",
    features: [
      "Material: WPC coextrudat – Generația II",
      "Culoare: Natural Beige",
      "Dimensiune: 2800 × 220 × 26 mm",
      "Dimensiune: 2000 × 220 × 26 mm",
      "Lățime totală: 220 mm",
      "Lățime utilă: 200 mm",
      "Grosime: 26 mm",
      "Finisaj cu aspect natural de lemn",
      "Rezistență la radiațiile UV",
      "Rezistență la umiditate și intemperii",
      "Întreținere redusă",
      "Utilizare: fațade, garduri, pereți și tavane exterioare",
    ],
  },

    {
    title: "Riflaj WPC Coextrudat - Silver Grey",
    slug: "riflaj-wpc-coextrudat-blue-gray",
    category: "riflaje-exterior",
    active: true,
    image: "/images/products/riflaje-exterior/blue-gray/01.webp",
    images: [
      "/images/products/riflaje-exterior/blue-gray/01.webp",
      "/images/products/riflaje-exterior/blue-gray/02.webp",
      "/images/products/riflaje-exterior/blue-gray/03.webp",
      "/images/products/riflaje-exterior/blue-gray/04.webp",
    ],
    short:
      "Riflajul WPC coextrudat de generația a II-a Silver Grey aduce un plus de rafinament arhitecturii contemporane prin nuanța sa elegantă de gri argintiu și textura inspirată de lemnul natural. Finisajul versatil se integrează armonios în proiectele moderne și minimaliste, în combinație cu betonul, sticla, metalul sau piatra naturală. Profilul tridimensional conferă profunzime suprafețelor, iar stratul protector coextrudat contribuie la rezistența materialului la radiațiile UV, umiditate și intemperii. O soluție premium pentru fațade, garduri și placări exterioare, cu întreținere redusă.",
    features: [
      "Material: WPC coextrudat – Generația II",
      "Culoare: Silver Grey",
      "Dimensiune: 2900 × 220 × 26 mm",
      "Lățime totală: 220 mm",
      "Lățime utilă: 200 mm",
      "Grosime: 26 mm",
      "Finisaj cu aspect natural de lemn",
      "Rezistență la radiațiile UV",
      "Rezistență la umiditate și intemperii",
      "Întreținere redusă",
      "Utilizare: fațade, garduri, pereți și tavane exterioare",
    ],
  },

   {
    title: "Riflaj WPC - Coffee Brown",
    slug: "riflaj-wpc-coffee-brown",
    category: "riflaje-exterior",
    active: true,
    image: "/images/products/riflaje-exterior/coffee-brown/01.webp",
    images: [
      "/images/products/riflaje-exterior/coffee-brown/01.webp",
      "/images/products/riflaje-exterior/coffee-brown/02.webp",
      "/images/products/riflaje-exterior/coffee-brown/03.webp",
      "/images/products/riflaje-exterior/coffee-brown/04.webp",
    ],
    short:
      "Riflajul WPC Coffee Brown îmbină aspectul natural al lemnului cu funcționalitatea materialelor compozite moderne. Nuanța caldă de maro cafea oferă eleganță și personalitate amenajărilor exterioare, integrându-se armonios în proiectele arhitecturale moderne și tradiționale. Profilul tridimensional creează un joc natural de lumini și umbre, evidențiind textura și profunzimea suprafețelor. O soluție estetică și practică pentru placarea fațadelor, gardurilor, pereților și tavanelor exterioare, cu întreținere redusă.",
    features: [
      "Material: WPC – Generația I",
      "Culoare: Coffee Brown",
      "Dimensiune: 2900 × 220 × 26 mm",
      "Dimensiune: 2800 × 220 × 26 mm",
      "Dimensiune: 2000 × 220 × 26 mm",
      "Lățime totală: 220 mm",
      "Lățime utilă: 200 mm",
      "Grosime: 26 mm",
      "Finisaj cu aspect natural de lemn",
      "Rezistență la umiditate și intemperii",
      "Întreținere redusă",
      "Utilizare: fațade, garduri, pereți și tavane exterioare",
    ],
  },

   {
    title: "Riflaj WPC - Light Grey",
    slug: "riflaj-wpc-light-gray",
    category: "riflaje-exterior",
    active: true,
    image: "/images/products/riflaje-exterior/light-gray/01.webp",
    images: [
      "/images/products/riflaje-exterior/light-gray/01.webp",
      "/images/products/riflaje-exterior/light-gray/02.webp",
      "/images/products/riflaje-exterior/light-gray/03.webp",
      "/images/products/riflaje-exterior/light-gray/04.webp",
    ],
    short:
      "Riflajul WPC Light Grey se remarcă prin nuanța luminoasă de gri deschis și textura inspirată de lemnul natural. Finisajul discret și elegant completează armonios arhitectura contemporană, fiind ideal pentru proiectele minimaliste și amenajările exterioare moderne. Profilul tridimensional adaugă profunzime și ritm vizual suprafețelor, integrându-se natural în combinație cu albul, antracitul, betonul și piatra naturală. O soluție versatilă, estetică și funcțională pentru fațade, garduri și placări exterioare, cu întreținere redusă.",
    features: [
      "Material: WPC – Generația I",
      "Culoare: Light Grey",
      "Dimensiune: 2900 × 220 × 26 mm",
      "Lățime totală: 220 mm",
      "Lățime utilă: 200 mm",
      "Grosime: 26 mm",
      "Finisaj cu aspect natural de lemn",
      "Rezistență la umiditate și intemperii",
      "Întreținere redusă",
      "Utilizare: fațade, garduri, pereți și tavane exterioare",
    ],
  },

  {
    title: "Profil Colțar – Pearl White",
    slug: "profil-coltar-pearl-white",
    category: "accesorii",
    active: true,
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
    active: true,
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
    active: true,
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