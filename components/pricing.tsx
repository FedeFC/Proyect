import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Mountain, Users } from "lucide-react"
import Link from "next/link"

export function Pricing() {
  const muroLibrePlans = [
    {
      name: "Pase por el Día",
      price: "$9100",
      description: "10% Off en efectivo - $8.200",
      features: ["Ideal para tu primera vez","Acceso completo al muro", "Válido por 1 día", "Sin limite de tiempo"],
      popular: false,
    },
    {
      name: "Pack de 4 Pases",
      price: "$25.500",
      description: "10% Off en efectivo - $23.000",
      features: [
        "Acceso completo al muro",
        "4 visitas flexibles",
        "Válido por 30 días",
        "Sin limite de tiempo",
      ],
      popular: false,
    },
    {
      name: "Pack de 8 Pases",
      price: "$41.500",
      description: "10% Off en efectivo - $37.500",
      features: [
        "Acceso completo al muro",
        "8 visitas flexibles",
        "Válido por 30 días",
        "Sin limite de tiempo",
      ],
      popular: true,
    },
    {
      name: "Ingresos Ilimitados",
      price: "$49.800",
      description: "10% Off en efectivo - $44.800",
      features: [
        "Acceso ilimitado al muro",
        "8 visitas flexibles",
        "Válido por 30 días",
        "Sin limite de tiempo",
  
      ],
      popular: false,
    },
  ]

  const clasesPlans = [
    {
      name: "Clases de Entrenamiento",
      price: "$55.500",
      description: "10% Off en efectivo - $49.900",
      features: [
        "8 Clases mensuales",
        "2 clases semanales de 2 hs",
        "Grupos reducidos",
        "Plan personalizado",
        "Acceso al muro en horarios de clase",
        "50% OFF en el resto de los packs",
      ],
      popular: true,
    },
    {
      name: "Escuelita para Niños",
      price: "$24.200",
      description: "10% Off en efectivo - $21.800",
      features: [
        "Clases todos los sábados",
        "2 hs de duración",
        "Instructores especializados",
        "Grupos por edad (8-14 años)",
        "Enfoque lúdico y seguro",
        "Equipo adaptado incluido",
        
      ],
      popular: false,
    },
    {
      name: "Clase de prueba",
      price: "$10.200",
      description: "10% Off en efectivo - $9.000",
      features: [
        "1 clases de prueba para adultos y niños",
        "2 hs de duración",
        "Clases grupales",
        "Instructores especializados",
        "Todos los niveles",
      ],
      popular: false,
    },
  ]

  return (
    <section id="planes" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-9 text-balance">
            Elige Tu Plan Perfecto
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-9">
            Opciones flexibles para todos los niveles y frecuencias
          </p>
        </div>

        <div className="mb-20">
          <div className="flex items-center justify-center gap-3 mb-20">
            <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent flex-1 max-w-xs" />
            <div className="flex items-center gap-2 px-6 py-3 bg-accent/10 rounded-full border border-accent/20">
              <Mountain className="w-5 h-6 text-accent" />
              <h3 className="text-2xl font-bold text-foreground">Muro Libre</h3>
            </div>
            <div className="h-px bg-gradient-to-r from-accent via-transparent to-transparent flex-1 max-w-xs" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7x2 mx-auto">
            {muroLibrePlans.map((plan, index) => (
              <Card
                key={index}
                className={`p-6 relative hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col ${
                  plan.popular ? "border-2 border-accent shadow-lg" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 rounded-full text-xs font-bold">
                    Más Popular
                  </div>
                )}

                <div className="text-center mb-6">
                  <h4 className="text-xl font-bold text-foreground mb-2 text-balance">{plan.name}</h4>
                  <div className="text-3xl font-bold text-foreground mb-1">{plan.price}</div>
                  <p className="text-xs text-muted-foreground">{plan.description}</p>
                </div>

                <ul className="space-y-2 mb-6 flex-1">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-foreground leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="#contacto">Seleccionar</Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-center gap-3 mb-20">
            <div className="h-px bg-gradient-to-r from-transparent via-accent to-transparent flex-1 max-w-xs" />
            <div className="flex items-center gap-2 px-6 py-3 bg-accent/10 rounded-full border border-accent/20">
              <Users className="w-5 h-5 text-accent" />
              <h3 className="text-2xl font-bold text-foreground">Clases de Entrenamiento</h3>
            </div>
            <div className="h-px bg-gradient-to-r from-accent via-transparent to-transparent flex-1 max-w-xs" />
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {clasesPlans.map((plan, index) => (
              <Card
                key={index}
                className={`p-6 relative hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col ${
                  plan.popular ? "border-2 border-accent shadow-lg" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 rounded-full text-xs font-bold">
                    Más Popular
                  </div>
                )}

                <div className="text-center mb-6">
                  <h4 className="text-xl font-bold text-foreground mb-2 text-balance">{plan.name}</h4>
                  <div className="text-3xl font-bold text-foreground mb-1">{plan.price}</div>
                  <p className="text-xs text-muted-foreground">{plan.description}</p>
                </div>

                <ul className="space-y-2 mb-6 flex-1">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-foreground leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="#contacto">Seleccionar</Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
