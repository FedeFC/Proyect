import type React from "react"
import type { Metadata } from "next"
import { Montserrat, Bebas_Neue } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { getStructuredData } from "@/lib/structured-data"
import "./globals.css"

const _montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
})

const _bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
})

export const metadata: Metadata = {
  title: "PROYECT - Muro de Escalada en La Plata | Boulder & Clases de Entrenamiento",
  description: "🧗 El mejor muro de escalada y boulder en La Plata, Buenos Aires. 150+ boulders renovados semanalmente. Clases de entrenamiento para todos los niveles. Escuelita para niños. 📍 24 e/ 46 y 47.",
  keywords: [
    "muro escalada la plata",
    "boulder la plata",
    "gimnasio escalada la plata",
    "clases escalada la plata",
    "escalada indoor buenos aires",
    "boulder buenos aires",
    "escuelita escalada niños",
    "entrenamiento escalada",
  ],
  authors: [{ name: "PROYECT Escalada" }],
  creator: "PROYECT Escalada",
  publisher: "PROYECT Escalada",
  applicationName: "PROYECT Escalada",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "http://localhost:3000",
    title: "PROYECT - Muro de Escalada en La Plata | Boulder & Clases",
    description: "El mejor muro de escalada y boulder en La Plata. 150+ boulders renovados semanalmente, clases de entrenamiento para todos los niveles, escuelita para niños. ¡Desafía tus límites!",
    siteName: "PROYECT Escalada",
    images: [
      {
        url: "/climbing-real-1.webp",
        width: 1200,
        height: 630,
        alt: "PROYECT - Muro de Escalada y Boulder en La Plata",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PROYECT - Muro de Escalada en La Plata",
    description: "150+ boulders, clases de entrenamiento, escuelita para niños. El mejor gimnasio de escalada en La Plata, Buenos Aires.",
    images: ["/climbing-real-1.webp"],
  },
  alternates: {
    canonical: "http://localhost:3000",
  },
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const structuredData = getStructuredData()

  return (
    <html lang="es">
      <head>
        <link rel="icon" href="favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="apple-touch-icon.png.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
