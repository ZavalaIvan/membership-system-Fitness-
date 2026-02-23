"use client"

import { ArrowLeft, Dumbbell } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface QrScreenProps {
  onNavigate: (screen: string) => void
}

export function QrScreen({ onNavigate }: QrScreenProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 pb-24">
      <div className="flex w-full max-w-sm flex-col items-center gap-6">
        {/* Back button */}
        <div className="flex w-full">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-card shadow-sm"
            aria-label="Volver"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>

        {/* Logo */}
        <div className="flex items-center gap-2">
          <Dumbbell className="h-5 w-5 text-primary" />
          <span className="font-heading text-sm font-semibold tracking-wider text-primary uppercase">
            FitClub Pass
          </span>
        </div>

        {/* QR Card */}
        <Card className="w-full border-0 shadow-lg">
          <CardContent className="flex flex-col items-center gap-5 p-6">
            <h2 className="font-heading text-lg font-bold">Tu pase digital</h2>

            {/* QR Code placeholder */}
            <div className="flex h-56 w-56 items-center justify-center rounded-2xl bg-foreground p-4">
              <svg
                viewBox="0 0 200 200"
                className="h-full w-full"
                aria-label="Codigo QR"
              >
                {/* QR pattern - simplified representation */}
                <rect fill="hsl(0, 0%, 100%)" width="200" height="200" rx="4" />
                {/* Corner squares */}
                <rect fill="hsl(220, 20%, 10%)" x="10" y="10" width="50" height="50" rx="4" />
                <rect fill="hsl(0, 0%, 100%)" x="18" y="18" width="34" height="34" rx="2" />
                <rect fill="hsl(220, 20%, 10%)" x="24" y="24" width="22" height="22" rx="1" />

                <rect fill="hsl(220, 20%, 10%)" x="140" y="10" width="50" height="50" rx="4" />
                <rect fill="hsl(0, 0%, 100%)" x="148" y="18" width="34" height="34" rx="2" />
                <rect fill="hsl(220, 20%, 10%)" x="154" y="24" width="22" height="22" rx="1" />

                <rect fill="hsl(220, 20%, 10%)" x="10" y="140" width="50" height="50" rx="4" />
                <rect fill="hsl(0, 0%, 100%)" x="18" y="148" width="34" height="34" rx="2" />
                <rect fill="hsl(220, 20%, 10%)" x="24" y="154" width="22" height="22" rx="1" />

                {/* Data dots */}
                {[
                  [70, 15], [80, 15], [100, 15], [110, 15], [120, 15],
                  [70, 25], [90, 25], [110, 25], [130, 25],
                  [70, 35], [80, 35], [90, 35], [100, 35], [120, 35], [130, 35],
                  [70, 45], [100, 45], [120, 45],
                  [70, 55], [80, 55], [90, 55], [110, 55], [130, 55],
                  [15, 70], [25, 70], [45, 70], [70, 70], [90, 70], [110, 70], [140, 70], [160, 70], [180, 70],
                  [15, 80], [35, 80], [55, 80], [80, 80], [100, 80], [120, 80], [150, 80], [170, 80],
                  [25, 90], [45, 90], [70, 90], [90, 90], [110, 90], [130, 90], [150, 90], [180, 90],
                  [15, 100], [35, 100], [55, 100], [80, 100], [100, 100], [140, 100], [160, 100],
                  [25, 110], [45, 110], [70, 110], [90, 110], [120, 110], [150, 110], [170, 110],
                  [15, 120], [55, 120], [80, 120], [100, 120], [110, 120], [140, 120], [180, 120],
                  [15, 130], [35, 130], [45, 130], [70, 130], [90, 130], [130, 130], [160, 130],
                  [70, 145], [90, 145], [110, 145], [130, 145], [150, 145], [170, 145],
                  [70, 155], [80, 155], [100, 155], [140, 155], [160, 155], [180, 155],
                  [70, 165], [90, 165], [120, 165], [140, 165], [170, 165],
                  [70, 175], [80, 175], [100, 175], [110, 175], [130, 175], [150, 175], [180, 175],
                  [70, 185], [90, 185], [120, 185], [140, 185], [160, 185],
                ].map(([x, y], i) => (
                  <rect
                    key={`qr-dot-${i}`}
                    fill="hsl(220, 20%, 10%)"
                    x={x}
                    y={y}
                    width="8"
                    height="8"
                    rx="1"
                  />
                ))}
              </svg>
            </div>

            <div className="text-center">
              <p className="font-heading text-sm font-semibold">Juan Perez</p>
              <p className="text-xs text-muted-foreground">Plan Premium</p>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground">
          Muestra este QR en la entrada del gimnasio para acceder
        </p>
      </div>
    </div>
  )
}
