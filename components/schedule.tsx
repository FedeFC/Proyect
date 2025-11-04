"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Clock, Users, Mountain } from "lucide-react"

type ScheduleMap = Record<string, string[]>

export function Schedule() {
  const [isMorning, setIsMorning] = useState(true)

  const days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]

  // Horarios base
  const morningTimes = ["10:00", "11:00", "12:00","13:00"]
  const afternoonTimes = [
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "18:30",
    "19:00",
    "20:00",
    "21:00",
    "22:00",
  ]

  // Clases de entrenamiento (por día y horario)
  const morningClasses: ScheduleMap = {
    Lunes: ["11:00"],
    Miércoles: ["11:00"],
    Sábado: ["11:30"],
  }

  const afternoonClasses: ScheduleMap = {
    Lunes: ["17:00", "20:00"],
    Martes: ["17:00", "18:30", "20:00"],
    Miércoles: ["17:00", "20:00"],
    Jueves: ["17:00", "18:30", "20:00"],
  }

  // Horarios de muro libre
  const morningFreeTimes: ScheduleMap = {
    Lunes: ["10:00", "10:30","11:00","11:30","12:00","12:30","13:00"],
    Martes: [],
    Miércoles: ["10:00", "10:30","11:00","11:30","12:00","12:30","13:00"],
    Jueves: [],
    Viernes: [],
    Sábado: [],
    Domingo: [],
  }

  const afternoonFreeTimes: ScheduleMap = {
    Lunes: ["16:00", "16:30","17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00","21:30","22:00"],
    Martes: ["16:00", "16:30","17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00","21:30","22:00"],
    Miércoles: ["16:00", "16:30","17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00","21:30","22:00"],
    Jueves: ["16:00", "16:30","17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00","21:30","22:00"],
    Viernes: ["16:00", "16:30","17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00","21:30","22:00"],
    Sábado: ["15:00","15:30","16:00", "16:30","17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00"],
    Domingo: ["15:00","15:30","16:00", "16:30","17:00","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00"],
  }

  const currentTimes = isMorning ? morningTimes : afternoonTimes
  const currentClasses = isMorning ? morningClasses : afternoonClasses
  const currentFreeTimes = isMorning ? morningFreeTimes : afternoonFreeTimes

  return (
    <section id="horarios" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Horarios y Actividades
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Planifica tu visita con nuestro horario semanal
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <Card className="p-6 md:p-8">

            {/* Selector de turno */}
            <div className="flex items-center justify-center gap-4 mb-8 pb-6 border-b border-border">
              <Label
                htmlFor="shift-toggle"
                className={`text-base md:text-lg font-semibold transition-colors ${
                  isMorning ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                <Clock className="inline-block w-5 h-5 mr-2 mb-1" />
                Turno Mañana (10:00 - 13:00)
              </Label>

              <Switch
                id="shift-toggle"
                checked={!isMorning}
                onCheckedChange={(checked) => setIsMorning(!checked)}
                className="data-[state=checked]:bg-accent"
              />

              <Label
                htmlFor="shift-toggle"
                className={`text-base md:text-lg font-semibold transition-colors ${
                  !isMorning ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                <Clock className="inline-block w-5 h-5 mr-2 mb-1" />
                Turno Tarde (15:00 - 22:00)
              </Label>
            </div>

            {/* Leyenda */}
            <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-accent" />
                <span className="text-sm font-medium text-foreground">
                  <Users className="inline-block w-4 h-4 mr-1 mb-0.5" />
                  Clases de Entrenamiento
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-muted" />
                <span className="text-sm font-medium text-foreground">
                  <Mountain className="inline-block w-4 h-4 mr-1 mb-0.5" />
                  Muro Libre
                </span>
              </div>
            </div>

            <p className="text-sm font-medium text-foreground text-center mb-4">
              <strong className="mb-2 block">Todas las clases de entrenamiento tienen una duración de 2hs.</strong> <br />
              Turno mañana: Lunes y Miercoles de 10 a 13hs <br />
              Turno Tarde: Lunes a Viernes de 16 a 22hs <br />
              Sábados, Domingos y Feriados: de 15 a 21hs.
            </p>

            {/* Tabla de horarios */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-border">
                    <th className="p-3 text-left font-bold text-foreground bg-muted/50 sticky left-0 z-10">
                      Horario
                    </th>
                    {days.map((day) => (
                      <th
                        key={day}
                        className="p-3 text-center font-bold text-foreground bg-muted/50 min-w-[100px]"
                      >
                        {day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentTimes.map((time) => (
                    <tr
                      key={time}
                      className="border-b border-border hover:bg-muted/30 transition-colors"
                    >
                      <td className="p-3 font-semibold text-foreground bg-background sticky left-0 z-10 border-r border-border">
                        {time}
                      </td>

                      {days.map((day) => {
                        const hasClass = currentClasses[day]?.includes(time)
                        const hasFree = currentFreeTimes[day]?.includes(time)

                        return (
                          <td key={`${day}-${time}`} className="p-2 text-center">
                            <div className="flex flex-col gap-1 items-center">
                              {/* Clases */}
                              {hasClass ? (
                                <div className="text-xs font-medium px-2 py-1.5 rounded bg-accent text-accent-foreground shadow-sm w-full text-center">
                                  Clase
                                </div>
                              ) : (
                                <div className="text-xs font-medium px-2 py-1.5 rounded text-transparent select-none w-full text-center">
                                  —
                                </div>
                              )}

                              {/* Muro libre */}
                              {hasFree ? (
                                <div className="text-xs font-medium px-2 py-1.5 rounded bg-muted text-muted-foreground w-full text-center">
                                  Libre
                                </div>
                              ) : (
                                <div className="text-xs font-medium px-2 py-1.5 rounded text-transparent select-none w-full text-center">
                                  —
                                </div>
                              )}
                            </div>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Nota final */}
            <div className="mt-8 p-4 bg-accent/10 rounded-lg border border-accent/20">
              <p className="text-sm text-foreground text-center leading-relaxed">
                <strong>Importante:</strong> Las clases de entrenamiento requieren reserva previa. Los horarios de muro
                libre pueden variar según la ocupación. Ambas actividades funcionan simultaneamente.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
