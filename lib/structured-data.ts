import type { Organization, LocalBusiness, WebSite, Service, Review } from "schema-dts"

export const organizationSchema: Organization = {
  "@type": "Organization",
  "@id": "https://proyect-escalada.com/#organization",
  name: "PROYECT Escalada",
  alternateName: "PROYECT",
  url: "https://proyect-escalada.com",
  logo: {
    "@type": "ImageObject",
    url: "https://proyect-escalada.com/logoBlanco.png",
    width: "512",
    height: "512",
  },
  image: "https://proyect-escalada.com/climbing-real-1.webp",
  description:
    "Muro de escalada y boulder en La Plata, Buenos Aires. 150+ boulders renovados semanalmente, clases de entrenamiento para todos los niveles.",
  sameAs: [
    "https://www.facebook.com/p/Proyect-Escalada-61574920596273/",
    "https://www.instagram.com/proyect.escalada/",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "24 e/ 46 y 47",
    addressLocality: "La Plata",
    addressRegion: "Buenos Aires",
    postalCode: "1900",
    addressCountry: "AR",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+54-221-456-789",
    contactType: "customer service",
    areaServed: "AR",
    availableLanguage: ["Spanish"],
  },
}

export const localBusinessSchema: LocalBusiness = {
  "@type": "SportsActivityLocation",
  "@id": "https://proyect-escalada.com/#localbusiness",
  name: "PROYECT Escalada",
  image: [
    "https://proyect-escalada.com/climbing-real-1.webp",
    "https://proyect-escalada.com/climbing-real-2.jpeg",
    "https://proyect-escalada.com/20241005234540_IMG_9795.jpg",
  ],
  description:
    "El mejor muro de escalada y boulder en La Plata, Buenos Aires. 150+ boulders renovados semanalmente. Clases de entrenamiento para todos los niveles, escuelita para niños de 8 a 14 años.",
  url: "https://proyect-escalada.com",
  telephone: "+54-221-456-789",
  email: "proyect24@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "24 e/ 46 y 47",
    addressLocality: "La Plata",
    addressRegion: "Buenos Aires",
    postalCode: "1900",
    addressCountry: "AR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -34.9214,
    longitude: -57.9544,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday"],
      opens: "10:00",
      closes: "13:00",
      description: "Turno mañana - Muro libre",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "16:00",
      closes: "22:00",
      description: "Turno tarde",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Wednesday"],
      opens: "10:00",
      closes: "13:00",
      description: "Turno mañana - Muro libre",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "15:00",
      closes: "21:00",
      description: "Fin de semana",
    },
  ],
  priceRange: "$$",
  paymentAccepted: ["Cash", "Credit Card"],
  currenciesAccepted: "ARS",
  sameAs: [
    "https://www.facebook.com/p/Proyect-Escalada-61574920596273/",
    "https://www.instagram.com/proyect.escalada/",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "3",
    bestRating: "5",
    worstRating: "1",
  },
}

export const webSiteSchema: WebSite = {
  "@type": "WebSite",
  "@id": "https://proyect-escalada.com/#website",
  url: "https://proyect-escalada.com",
  name: "PROYECT Escalada",
  description: "Muro de escalada y boulder en La Plata",
  publisher: {
    "@id": "https://proyect-escalada.com/#organization",
  },
  inLanguage: "es-AR",
}

export const climbingServiceSchema: Service = {
  "@type": "Service",
  name: "Clases de Entrenamiento de Escalada",
  description:
    "Clases grupales de escalada y boulder con instructores especializados. 8 clases mensuales, grupos reducidos, plan personalizado.",
  provider: {
    "@id": "https://proyect-escalada.com/#organization",
  },
  areaServed: {
    "@type": "City",
    name: "La Plata",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Planes de Escalada",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Pase por el Día",
          description: "Acceso completo al muro por 1 día sin límite de tiempo",
        },
        price: "9100",
        priceCurrency: "ARS",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Pack de 4 Pases",
          description: "4 visitas flexibles válidas por 30 días",
        },
        price: "25500",
        priceCurrency: "ARS",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Pack de 8 Pases",
          description: "8 visitas flexibles válidas por 30 días",
        },
        price: "41500",
        priceCurrency: "ARS",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Clases de Entrenamiento",
          description: "8 clases mensuales de 2 horas con plan personalizado",
        },
        price: "55500",
        priceCurrency: "ARS",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Escuelita para Niños",
          description: "Clases todos los sábados para niños de 8 a 14 años",
        },
        price: "24200",
        priceCurrency: "ARS",
      },
    ],
  },
}

export const reviewsSchema: Review[] = [
  {
    "@type": "Review",
    author: {
      "@type": "Person",
      name: "Tomas Agustín Levy",
    },
    datePublished: "2024-08-05",
    reviewBody:
      "Voy a las clases con gonza y además suelo ir al muro libre, es todo excelente. Buen clima, buenas instalaciones, gente copada. Renuevan los muros seguido, asique siempre tenes algo distinto que hacer. Se arma una comunidad espectacular. Recomiendo totalmente",
    reviewRating: {
      "@type": "Rating",
      ratingValue: "5",
      bestRating: "5",
      worstRating: "1",
    },
  },
  {
    "@type": "Review",
    author: {
      "@type": "Person",
      name: "Juan Cruz del Arco",
    },
    datePublished: "2024-11-05",
    reviewBody:
      "El lugar es increíble, te dan ganas de pasar todo el día ahí, no solo porque esta todo impecable sino también porque los pibes tienen la mejor onda",
    reviewRating: {
      "@type": "Rating",
      ratingValue: "5",
      bestRating: "5",
      worstRating: "1",
    },
  },
  {
    "@type": "Review",
    author: {
      "@type": "Person",
      name: "Laura Jurado",
    },
    datePublished: "2024-11-05",
    reviewBody:
      "Hermoso lugar para los amantes del boulder, todos los niveles, muy buena onda, todas las facilidades para quienes quieren entrar en el mundo de la escalada. Super recomendado ♡♡♡♡",
    reviewRating: {
      "@type": "Rating",
      ratingValue: "5",
      bestRating: "5",
      worstRating: "1",
    },
  },
]

export function getStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema, localBusinessSchema, webSiteSchema, climbingServiceSchema, ...reviewsSchema],
  }
}

