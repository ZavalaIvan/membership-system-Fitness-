"use client"

import { MapPin, Star, ArrowLeft } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { gyms } from "@/lib/data"

interface GymsListProps {
  onNavigate: (screen: string, data?: Record<string, string>) => void
}

export function GymsList({ onNavigate }: GymsListProps) {
  return (
    <div className="flex flex-col gap-5 px-4 pb-24 pt-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-card shadow-sm"
          aria-label="Volver"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <h1 className="font-heading text-2xl font-bold">Gimnasios</h1>
      </div>

      <p className="text-sm text-muted-foreground">
        {gyms.length} gimnasios disponibles con tu membresía
      </p>

      {/* Gym cards */}
      <div className="flex flex-col gap-4">
        {gyms.map((gym) => (
          <Card
            key={gym.id}
            className="cursor-pointer overflow-hidden border-0 shadow-sm transition-shadow hover:shadow-md"
            onClick={() => onNavigate("gymProfile", { gymId: gym.id })}
          >
            <div className="relative h-44 w-full">
              <img
                src={gym.image || "/placeholder.svg"}
                alt={gym.name}
                className="h-full w-full object-cover"
                crossOrigin="anonymous"
              />
              <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 backdrop-blur-sm">
                <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-semibold text-foreground">{gym.rating}</span>
              </div>
            </div>
            <CardContent className="flex flex-col gap-2 p-4">
              <h3 className="font-heading text-base font-bold">{gym.name}</h3>
              <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                {gym.address}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {gym.classTypes.map((type) => (
                  <Badge
                    key={type}
                    variant="secondary"
                    className="rounded-full text-xs font-normal"
                  >
                    {type}
                  </Badge>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                className="mt-2 w-fit rounded-full text-xs bg-transparent"
                onClick={(e) => {
                  e.stopPropagation()
                  onNavigate("gymProfile", { gymId: gym.id })
                }}
              >
                Ver clases
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
