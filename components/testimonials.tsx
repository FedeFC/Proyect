"use client"

import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Tomas Agustín Levy",
      rating: 5,
      comment:
        "Voy a las clases con gonza y además suelo ir al muro libre, es todo excelente. Buen clima, buenas instalaciones, gente copada. Renuevan los muros seguido, asique siempre tenes algo distinto que hacer. Se arma una comunidad espectacular. Recomiendo totalmente",
      initials: "TL",
      time: "Hace 3 meses",
    },
    {
      name: "Juan Cruz del Arco",
      rating: 5,
      comment:
        "El lugar es increíble, te dan ganas de pasar todo el día ahí, no solo porque esta todo impecable sino también porque los pibes tienen la mejor onda",
      initials: "JC",
      time: "Hace un año",
    },
    {
      name: "Laura Jurado",
      rating: 5,
      comment:
        "Hermoso lugar para los amantes del boulder, todos los niveles, muy buena onda, todas las facilidades para quienes quieren entrar en el mundo de la escalada. Super recomendado ♡♡♡♡",
      initials: "LJ",
      time: "Hace un año",
      badge: "Local Guide",
    },
  ]

  const news = [
    {
      title: "Festi-Boulder - 2 años",
      imagen: <img src="\festiboulder.jpg" alt="Evento Festi-Boulder 2° aniversario PROYECT con escaladores y música" className=" rounded-xl overflow-hidden w-full h-full object-cover" />,
      date: "15 Noviembre 2025",
      description: "Festejamos nuestro 2° año, a pura fiesta y muchos bloques nuevos, no te quedes afuera !",
    },
    {
      title: "Nuevo horario !",
      imagen: <img src="\Chuky.jpg" alt="Instructor Gonzalo Chuky enseñando técnica de escalada en clase de entrenamiento" className="rounded-xl " />,
      date: "13 Octubre 2025",
      description: "Nuevo horario para clases de entrenamiento los dias Martes y Jueves de 18.30 a 20.30hs",
    },
    {
      title: "Competencia Regional AEBA",
      imagen: <img src="\Aeba.jpg" alt="Competencia Regional AEBA 2025 en PROYECT La Plata con competidores escalando" className="rounded-xl"/>,
      date: "12 Julio 2025",
      description: "Fuimos Sede para la ultima fecha de 'El Circuito AEBA 2025'",
    },
  ]

  const actividades = [
    {
      title: "Clases de entrenamiento",
      description: "Contamos con clases de entrenamiento grupales para todos los niveles. No es necesario tener experiencia previa",
    },
    {
      title: "Visitas escuelas",
      description: "Disponemos de una infraestructura que nos permite recibir a escuelas e instituciones para que conozcan la actividad",
    },
    {
      title: "Cumpleaños",
      description: "Festeja un cumpleaños diferente junto con tus amigos y familiares !",
    },
  ]

  return (
    <section id="testimonios" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Lo Que Piensa Nuestra Comunidad
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">Historias reales de usuarios reales</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="w-12 h-12 bg-gradient-to-br from-accent via-[#ff6b35] to-[#ff8c42]">
                  <AvatarFallback className="bg-transparent text-white font-bold text-lg">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                    {testimonial.badge && (
                      <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded">{testimonial.badge}</span>
                    )}
                  </div>
                  <div className="flex gap-1 items-center">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                    <span className="text-xs text-muted-foreground ml-2">{testimonial.time}</span>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">{testimonial.comment}</p>
            </Card>
          ))}
        </div>
        
          {/* Novedades  */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h3 className="text-xl md:text-5xl font-bold text-foreground mb-4">Novedades</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
          {news.map((item, index) => (
            <Card key={index}  className="flex flex-col p-6 border-l-6 border-l-[#ff6b35] hover:shadow-lg transition-shadow">
              <div className="text-sm text-accent font-medium mb-2">{item.date}</div>
              <h4 className="text-xl font-bold text-foreground mb-3">{item.title}</h4>
              
              <div className="w-full aspect-[16/9] mb-4 rounded-xl overflow-hidden aspect-square">{item.imagen}</div>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            </Card>
          ))}

        </div>


        {/* Actividades que brindamos  */}
        <div className="max-w-3xl mx-auto text-center mb-12 mt-15">
          <h3 className="text-3xl md:text-5xl font-bold  mb-4 text-accent">Actividades</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {actividades.map((item, index) => (
            <Card key={index} className="p-6 border-l-4 border-l-accent hover:shadow-lg transition-shadow">
              <h4 className="text-xl font-bold text-accent text-foreground  mb-2">{item.title}</h4>
              <p className="text-muted-foreground leading-relaxed ">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
