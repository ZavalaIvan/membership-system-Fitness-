"use client"

import { Dumbbell } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SplashScreenProps {
  onExplore: () => void
}

export function SplashScreen({ onExplore }: SplashScreenProps) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-foreground px-6 text-center">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=900&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/80 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2">
          <Dumbbell className="h-5 w-5 text-primary" />
          <span className="font-heading text-sm font-semibold tracking-wider text-primary uppercase">
            FitClub Pass
          </span>
        </div>

        <h1 className="font-heading text-4xl font-bold leading-tight text-primary-foreground md:text-5xl text-balance">
          Entrena donde quieras con una sola membresía
        </h1>

        <p className="max-w-sm text-lg leading-relaxed text-primary-foreground/70">
          Accede a gimnasios y clases con un solo pase. Yoga, funcional, pilates y más.
        </p>

        <Button
          size="lg"
          onClick={onExplore}
          className="mt-4 rounded-full px-8 py-6 text-base font-semibold"
        >
          Explorar clubes
        </Button>
      </div>
    </div>
  )
}
