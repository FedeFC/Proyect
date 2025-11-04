"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  const handleScrollToAbout = () => {
    const aboutSection = document.getElementById("sobre-nosotros")
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary">
      <div className="absolute inset-0 bg-[url('/climbing-hero-new.jpeg')] bg-cover bg-center opacity-50" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight text-balance">
            Desafía Tus Límites
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Experimenta la emoción de la escalada en el muro más moderno de la ciudad. Para principiantes y expertos.
          </p>

          <div className="flex justify-center">
            <Button
              onClick={handleScrollToAbout}
              size="lg"
              className="bg-gradient-to-r from-[#FF6B35] to-[#FF8C42] text-white hover:from-[#FF5722] hover:to-[#FF7B32] text-base px-8 shadow-lg hover:shadow-xl transition-all"
            >
              Conocer Más
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none">
        <div className="absolute inset-0">
          <svg
            className="absolute bottom-0 w-full h-full"
            viewBox="0 0 1200 50"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="triangleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: "hsl(var(--accent))", stopOpacity: 0.3 }} />
                <stop offset="50%" style={{ stopColor: "hsl(var(--accent))", stopOpacity: 0.1 }} />
                <stop offset="100%" style={{ stopColor: "hsl(var(--accent))", stopOpacity: 0.3 }} />
              </linearGradient>
            </defs>
            <polygon points="200,50 600,10 1000,50" fill="url(#triangleGradient)" />
          </svg>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  )
}
