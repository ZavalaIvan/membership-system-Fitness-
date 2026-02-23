"use client"

import { useState } from "react"
import { ArrowLeft, Clock, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { allClasses, classTypes } from "@/lib/data"

interface ClassesListProps {
  onNavigate: (screen: string, data?: Record<string, string>) => void
}

export function ClassesList({ onNavigate }: ClassesListProps) {
  const [activeFilter, setActiveFilter] = useState("Todas")

  const filteredClasses =
    activeFilter === "Todas"
      ? allClasses
      : allClasses.filter((c) => c.type === activeFilter)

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
        <h1 className="font-heading text-2xl font-bold">Clases</h1>
      </div>

      {/* Filter chips */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {classTypes.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setActiveFilter(type)}
            className={`flex-shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeFilter === type
                ? "bg-primary text-primary-foreground"
                : "bg-card text-foreground shadow-sm hover:bg-accent"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <p className="text-sm text-muted-foreground">
        {filteredClasses.length} clase{filteredClasses.length !== 1 ? "s" : ""} disponible
        {filteredClasses.length !== 1 ? "s" : ""}
      </p>

      {/* Class cards */}
      <div className="flex flex-col gap-3">
        {filteredClasses.map((cls) => (
          <Card key={cls.id} className="overflow-hidden border-0 shadow-sm">
            <div className="flex gap-0">
              <div className="relative h-auto w-24 flex-shrink-0">
                <img
                  src={cls.image || "/placeholder.svg"}
                  alt={cls.name}
                  className="h-full w-full object-cover"
                  crossOrigin="anonymous"
                />
              </div>
              <CardContent className="flex flex-1 flex-col gap-2 p-3.5">
                <div className="flex items-start justify-between">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-heading text-sm font-bold">{cls.name}</h3>
                    <p className="text-xs text-muted-foreground">{cls.instructor}</p>
                  </div>
                  <Badge variant="secondary" className="rounded-full text-[10px] font-normal">
                    {cls.type}
                  </Badge>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {cls.gymName}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {cls.time}
                    </span>
                    <span>{cls.duration}</span>
                    <span>{cls.spots} lugares</span>
                  </div>
                  <Button
                    size="sm"
                    className="h-7 rounded-full px-3 text-[11px]"
                    onClick={() => onNavigate("reservation", { classId: cls.id })}
                  >
                    Reservar
                  </Button>
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
