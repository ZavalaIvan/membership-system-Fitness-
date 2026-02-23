"use client"

import { ArrowLeft, MapPin, Star, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { gyms } from "@/lib/data"

interface GymProfileProps {
  gymId: string
  onNavigate: (screen: string, data?: Record<string, string>) => void
}

export function GymProfile({ gymId, onNavigate }: GymProfileProps) {
  const gym = gyms.find((g) => g.id === gymId)

  if (!gym) return null

  return (
    <div className="flex flex-col pb-24">
      {/* Gallery header */}
      <div className="relative h-56 w-full md:h-72">
        <img
          src={gym.gallery[0] || "/placeholder.svg"}
          alt={gym.name}
          className="h-full w-full object-cover"
          crossOrigin="anonymous"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        <button
          type="button"
          onClick={() => onNavigate("gyms")}
          className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-card/90 shadow-sm backdrop-blur-sm"
          aria-label="Volver"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="absolute bottom-4 left-4 right-4">
          <h1 className="font-heading text-2xl font-bold text-primary-foreground">{gym.name}</h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-primary-foreground/80">
            <MapPin className="h-3.5 w-3.5" />
            {gym.address}
          </p>
        </div>
      </div>

      {/* Small gallery row */}
      <div className="flex gap-2 overflow-x-auto px-4 py-3">
        {gym.gallery.map((img, i) => (
          <img
            key={`gallery-${gym.id}-${i}`}
            src={img || "/placeholder.svg"}
            alt={`${gym.name} foto ${i + 1}`}
            className="h-16 w-24 flex-shrink-0 rounded-lg object-cover"
            crossOrigin="anonymous"
          />
        ))}
      </div>

      <div className="flex flex-col gap-5 px-4 pt-2">
        {/* Rating + types */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-full bg-accent px-3 py-1">
            <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-semibold text-accent-foreground">{gym.rating}</span>
          </div>
          {gym.classTypes.map((type) => (
            <Badge key={type} variant="secondary" className="rounded-full text-xs font-normal">
              {type}
            </Badge>
          ))}
        </div>

        {/* Description */}
        <div>
          <h2 className="font-heading text-base font-bold">Acerca del gimnasio</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{gym.description}</p>
        </div>

        {/* Classes */}
        <div>
          <h2 className="font-heading text-base font-bold">
            Clases disponibles ({gym.classes.length})
          </h2>
          <div className="mt-3 flex flex-col gap-3">
            {gym.classes.map((cls) => (
              <Card key={cls.id} className="border-0 shadow-sm">
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold">{cls.name}</h3>
                      <Badge
                        variant="secondary"
                        className="rounded-full text-[10px] font-normal"
                      >
                        {cls.type}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{cls.instructor}</p>
                    <div className="mt-0.5 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {cls.time}
                      </span>
                      <span>{cls.duration}</span>
                      <span>{cls.spots} lugares</span>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    className="h-8 rounded-full px-4 text-xs"
                    onClick={() => onNavigate("reservation", { classId: cls.id })}
                  >
                    Reservar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
