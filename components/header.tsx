"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "#inicio", label: "Inicio" },
    { href: "#sobre-nosotros", label: "Sobre Nosotros" },
    { href: "#testimonios", label: "Testimonios" },
    { href: "#planes", label: "Planes" },
    { href: "#horarios", label: "Horarios" },
    { href: "#contacto", label: "Contacto" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/90 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group relative z-10">
            <div className="relative">
              <Image
                src="/logoBlanco.png"
                alt="PROYECT Logo"
                width={50}
                height={50}
              />
            </div>
            <span
              className={`hidden md:block text-lg font-bold tracking-wide transition-all duration-300 ${
                isScrolled ? "text-white" : "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
              }`}
              style={{ fontFamily: "var(--font-display)" }}
            >
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-1.5 text-sm font-medium tracking-wide transition-all duration-300 group ${
                  isScrolled ? "text-white/90 hover:text-white" : "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                }`}
                style={{
                  fontFamily: "var(--font-sans)",
                }}
              >
                <span className="relative z-10">{item.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#FF6B35] to-[#FF1493] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button
              asChild
              className="bg-gradient-to-r from-[#FF6B35] to-[#FF1493] text-white font-semibold tracking-wide px-5 py-1.5 text-sm hover:shadow-lg hover:shadow-[#FF6B35]/30 hover:scale-105 transition-all duration-300"
              style={{
                fontFamily: "var(--font-sans)",
              }}
            >
              <Link href="#contacto">Reservar Ahora</Link>
            </Button>
          </div>

          <button
            className={`lg:hidden p-2 rounded-lg transition-all duration-300 ${
              isScrolled
                ? "text-white hover:bg-white/10"
                : "text-white hover:bg-black/20 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-white/10 bg-black/95 backdrop-blur-md">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-white/90 hover:text-white hover:bg-white/5 transition-all duration-300 py-2.5 px-4 rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                asChild
                className="bg-gradient-to-r from-[#FF6B35] to-[#FF1493] text-white font-semibold tracking-wide mt-4"
                style={{
                  fontFamily: "var(--font-sans)",
                }}
              >
                <Link href="#contacto" onClick={() => setIsMobileMenuOpen(false)}>
                  Reservar Ahora
                </Link>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
