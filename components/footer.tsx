import Image from "next/image"
import Link from "next/link"
import { Instagram} from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-2">
          <div>
            <Image src="/logo-black.png" alt="PROYECT Logo" width={80} height={80} className="mb-5 invert" />
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              El mejor espacio para potenciarte a desafiar tus límites y alcanzar nuevas alturas.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Navegación</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#inicio"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="#sobre-nosotros"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="#planes"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Planes
                </Link>
              </li>
              <li>
                <Link
                  href="#horarios"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Horarios
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Nuestras redes</h4>
            <div className="flex gap-4">

              <Link target="_blank"
                href="https://www.instagram.com/proyect.escalada/?hl=es"
                className="group p-2 rounded-lg bg-gradient-to-r from-[#FF512F] to-[#DD2476] hover:opacity-90 transition-all duration-200"
              >
                <Instagram className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/80">
          <p>&copy; 2025 PROYECT. Todos los derechos reservados. Estudio-0ne</p>
        </div>
      </div>
    </footer>
  )
}
