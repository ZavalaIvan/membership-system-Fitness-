"use client"

import { Home, MapPin, CalendarDays, QrCode } from "lucide-react"

interface BottomNavProps {
  activeScreen: string
  onNavigate: (screen: string) => void
}

const navItems = [
  { id: "home", label: "Inicio", icon: Home },
  { id: "gyms", label: "Gimnasios", icon: MapPin },
  { id: "classes", label: "Clases", icon: CalendarDays },
  { id: "qr", label: "Mi QR", icon: QrCode },
]

export function BottomNav({ activeScreen, onNavigate }: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-md"
      aria-label="Navegacion principal"
    >
      <div className="mx-auto flex max-w-lg items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive =
            activeScreen === item.id ||
            (item.id === "gyms" && activeScreen === "gymProfile")
          const Icon = item.icon

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-0.5 rounded-xl px-4 py-1.5 transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
      {/* Safe area for iOS */}
      <div className="h-safe-area-bottom" />
    </nav>
  )
}
