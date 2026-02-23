"use client"

import { CheckCircle2, Clock, MapPin, User, CalendarDays } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { allClasses } from "@/lib/data"

interface ReservationScreenProps {
  classId: string
  onNavigate: (screen: string, data?: Record<string, string>) => void
}

export function ReservationScreen({ classId, onNavigate }: ReservationScreenProps) {
  const cls = allClasses.find((c) => c.id === classId)

  if (!cls) return null

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 pb-24">
      <div className="flex w-full max-w-sm flex-col items-center gap-6">
        {/* Success icon */}
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent">
          <CheckCircle2 className="h-10 w-10 text-primary" />
        </div>

        <div className="text-center">
          <h1 className="font-heading text-2xl font-bold">Reserva confirmada</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Tu lugar esta asegurado. Recuerda llegar 10 minutos antes.
          </p>
        </div>

        {/* Class summary */}
        <Card className="w-full border-0 shadow-sm">
          <CardContent className="flex flex-col gap-4 p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-base font-bold">{cls.name}</h3>
              <Badge variant="secondary" className="rounded-full text-xs font-normal">
                {cls.type}
              </Badge>
            </div>

            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <User className="h-4 w-4 flex-shrink-0" />
                <span>{cls.instructor}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span>{cls.gymName}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 flex-shrink-0" />
                <span>
                  {cls.time} - {cls.duration}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <CalendarDays className="h-4 w-4 flex-shrink-0" />
                <span>Hoy</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex w-full flex-col gap-3">
          <Button
            size="lg"
            className="w-full rounded-full py-6 text-base font-semibold"
            onClick={() => onNavigate("qr")}
          >
            Mostrar mi QR
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full rounded-full py-6 text-base font-semibold bg-transparent"
            onClick={() => onNavigate("home")}
          >
            Volver al inicio
          </Button>
        </div>
      </div>
    </div>
  )
}
