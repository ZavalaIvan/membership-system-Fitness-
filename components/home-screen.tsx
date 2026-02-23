"use client"

import { MapPin, Dumbbell, CalendarDays, QrCode, Star, ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { gyms, allClasses } from "@/lib/data"

interface HomeScreenProps {
  onNavigate: (screen: string, data?: Record<string, string>) => void
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const featuredGym = gyms[0]
  const classOfDay = allClasses[0]

  return (
    <div className="flex flex-col gap-6 px-4 pb-24 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Buenos dias</p>
          <h1 className="font-heading text-2xl font-bold">Mi FitClub Pass</h1>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
          <span className="text-sm font-bold text-primary-foreground">JP</span>
        </div>
      </div>

      {/* Membership card */}
      <Card className="overflow-hidden border-0 bg-foreground shadow-lg">
        <CardContent className="flex flex-col gap-3 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Dumbbell className="h-5 w-5 text-primary" />
              <span className="font-heading text-sm font-semibold text-primary">FitClub Pass</span>
            </div>
            <Badge className="rounded-full bg-primary/20 text-primary hover:bg-primary/20">
              Activa
            </Badge>
          </div>
          <div>
            <p className="text-lg font-bold text-primary-foreground">Juan Perez</p>
            <p className="text-sm text-primary-foreground/60">Plan Premium - Vence: Mar 2027</p>
          </div>
        </CardContent>
      </Card>

      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => onNavigate("gyms")}
          className="flex flex-col items-center gap-2 rounded-2xl bg-card p-4 shadow-sm transition-colors hover:bg-accent"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent">
            <MapPin className="h-5 w-5 text-accent-foreground" />
          </div>
          <span className="text-xs font-medium text-foreground">Gimnasios</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate("classes")}
          className="flex flex-col items-center gap-2 rounded-2xl bg-card p-4 shadow-sm transition-colors hover:bg-accent"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent">
            <CalendarDays className="h-5 w-5 text-accent-foreground" />
          </div>
          <span className="text-xs font-medium text-foreground">Clases</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate("qr")}
          className="flex flex-col items-center gap-2 rounded-2xl bg-card p-4 shadow-sm transition-colors hover:bg-accent"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent">
            <QrCode className="h-5 w-5 text-accent-foreground" />
          </div>
          <span className="text-xs font-medium text-foreground">Mi QR</span>
        </button>
      </div>

      {/* Featured gym */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold">Gimnasio destacado</h2>
          <button
            type="button"
            onClick={() => onNavigate("gyms")}
            className="flex items-center gap-1 text-sm font-medium text-primary"
          >
            Ver todos <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <Card
          className="cursor-pointer overflow-hidden border-0 shadow-sm transition-shadow hover:shadow-md"
          onClick={() => onNavigate("gymProfile", { gymId: featuredGym.id })}
        >
          <div className="relative h-40 w-full">
            <img
              src={featuredGym.image || "/placeholder.svg"}
              alt={featuredGym.name}
              className="h-full w-full object-cover"
              crossOrigin="anonymous"
            />
            <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-card/90 px-2 py-1 backdrop-blur-sm">
              <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-semibold text-foreground">{featuredGym.rating}</span>
            </div>
          </div>
          <CardContent className="flex flex-col gap-1.5 p-4">
            <h3 className="font-heading text-base font-bold">{featuredGym.name}</h3>
            <p className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              {featuredGym.neighborhood}
            </p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {featuredGym.classTypes.map((type) => (
                <Badge
                  key={type}
                  variant="secondary"
                  className="rounded-full text-xs font-normal"
                >
                  {type}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Class of the day */}
      <section className="flex flex-col gap-3">
        <h2 className="font-heading text-lg font-bold">Clase del dia</h2>
        <Card className="overflow-hidden border-0 shadow-sm">
          <div className="flex gap-0">
            <div className="relative h-auto w-28 flex-shrink-0">
              <img
                src={classOfDay.image || "/placeholder.svg"}
                alt={classOfDay.name}
                className="h-full w-full object-cover"
                crossOrigin="anonymous"
              />
            </div>
            <CardContent className="flex flex-1 flex-col justify-between gap-2 p-4">
              <div>
                <Badge variant="secondary" className="mb-1.5 rounded-full text-xs font-normal">
                  {classOfDay.type}
                </Badge>
                <h3 className="font-heading text-sm font-bold">{classOfDay.name}</h3>
                <p className="text-xs text-muted-foreground">
                  {classOfDay.instructor} - {classOfDay.gymName}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  {classOfDay.time} - {classOfDay.duration}
                </span>
                <Button
                  size="sm"
                  className="h-8 rounded-full px-4 text-xs"
                  onClick={(e) => {
                    e.stopPropagation()
                    onNavigate("reservation", { classId: classOfDay.id })
                  }}
                >
                  Reservar
                </Button>
              </div>
            </CardContent>
          </div>
        </Card>
      </section>
    </div>
  )
}
