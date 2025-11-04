"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
import { MapPin, Phone, Mail, Clock, Scissors } from "lucide-react"
// import { Content } from "next/font/google"

export function Contact() {

  const contactInfo = [
    {
      icon: MapPin,
      title: "Dirección",
      content: "24 e/ 46 y 47, La Plata, Buenos Aires",
    },
    {
      icon: Phone,
      title: "Teléfono",
      content: "+54 221 456  789",
    },
    {
      icon: Mail,
      title: "Email",
      content: "proyect24@gmail.com",
    
    },
    {
      icon: Clock,
      title: "Horarios",
      content: (
       <div>
         Turno Mañana: <strong>Lun y Miér: 10:00 - 13:00</strong><br />
         Turno Tarde: <strong>Lun - Vie: 16:00 - 22:00</strong><br />
         Sáb, Dom y Feriados: <strong>15:00 - 21:00</strong>
        </div>
      ),
    },
  ]

  return ( 
    <section id="contacto" className="py-20 md:py-32 bg-background overflow-x-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">Contactanos</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">¿Tenes preguntas? Estamos para ayudarte</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-6">
            
            {contactInfo.map((info, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <info.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{info.title}</h3>
                    <div className="text-muted-foreground leading-relaxed"> {info.content}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mb-16 space-y-6">
            
            <Card className="p-6 bg-muted/50">
              <h3 className="font-bold text-foreground mb-4">Como llegar ?</h3>
              <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2380.9292324482!2d-57.9698304!3d-34.928636299999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a2e7e0fbc31783%3A0xb6671ac430e50b2e!2sProyect%20Escalada!5e1!3m2!1ses-419!2sar!4v1762022177025!5m2!1ses-419!2sar" width="100%" height="100%" referrerPolicy="no-referrer-when-downgrade"></iframe>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
