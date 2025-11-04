import { Card } from "@/components/ui/card"
import { Dumbbell, Users, Trophy, Bike, Target } from "lucide-react"

export function About() {
  const firstRowBenefits = [
    {
      icon: Dumbbell,
      title: "Entrenamiento Completo",
      description: "Fortalecé todo tu cuerpo mientras disfrutás de cada ascenso",
    },
    {
      icon: Trophy,
      title: "150+ Boulders",
      description: "Bloques pensados para todos los niveles que se renuevan semanalmente, para iniciantes y expertos",
    },
    {
      icon: Target,
      title: "Zona de Entrenamiento",
      description: "Gimnasio completo y campus board para potenciar tu técnica ",
    },
  ]

  const secondRowBenefits = [
    {
      icon: Users,
      title: "Comunidad Activa",
      description: "Conectá con una comunidad de escaladores apasionados y compartí tu progreso",
    },
    {
      icon: Bike,
      title: "Bicicletero Seguro",
      description: "Contamos con un bicicletero interno para que puedas escalar sin preocupaciones",
    },
  ]

  return (
    <section id="sobre-nosotros" className="relative py-20 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex items-center justify-center mb-12">
          <div className="h-1 w-16 bg-gradient-to-r from-transparent to-accent rounded-full" />
          <div className="h-2 w-2 bg-accent rounded-full mx-4 animate-pulse" />
          <div className="h-1 w-16 bg-gradient-to-l from-transparent to-accent rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Más que un Muro de Escalada
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            <strong className="text-xl font-bold">PROYECT</strong> es el espacio perfecto para desafiar tus límites, mejorar tu condición física y conectar con una
            comunidad apasionada por la escalada y la naturaleza. 
          </p>
        </div>

        <div className="mb-16 space-y-6">
          {/* Primera fila - 3 tarjetas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {firstRowBenefits.map((benefit, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-xl transition-all duration-500 border-2 hover:border-accent/50 hover:-translate-y-1 group"
              >
                <div className="flex flex-col items-center text-center h-full">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <benefit.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{benefit.description}</p>
                </div>
              </Card>
            ))}
          </div>

          {/* Segunda fila - 2 tarjetas centradas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {secondRowBenefits.map((benefit, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-xl transition-all duration-300 border-2 hover:border-accent/50 hover:-translate-y-1 group"
              >
                <div className="flex flex-col items-center text-center h-full">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <benefit.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{benefit.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="relative h-64 md:h-140 rounded-xl overflow-hidden group">
            <img
              src="/climbing-real-1.webp"
              alt="Escaladora en muro de boulder con presas coloridas"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="relative h-64 md:h-140 rounded-xl overflow-hidden group">
            <img
              src="/climbing-real-2.jpeg"
              alt="Escalador en posición dinámica en muro interior"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="relative h-64 md:h-140 rounded-xl overflow-hidden group">
            <img
              src="\20241005234540_IMG_9795.jpg"
              alt="Escaladora en muro con volúmenes grandes y presas coloridas"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
