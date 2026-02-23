"use client"

import {
  LayoutDashboard,
  Dumbbell,
  CalendarDays,
  Users,
  ClipboardList,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"

const navItems = [
  { id: "overview", label: "Resumen", icon: LayoutDashboard },
  { id: "gyms", label: "Gimnasios", icon: Dumbbell },
  { id: "classes", label: "Clases", icon: CalendarDays },
  { id: "members", label: "Miembros", icon: Users },
  { id: "reservations", label: "Reservas", icon: ClipboardList },
]

interface AdminSidebarProps {
  activeSection: string
  onNavigate: (section: string) => void
}

export function AdminSidebar({ activeSection, onNavigate }: AdminSidebarProps) {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-border bg-card">
      {/* Logo */}
      <div className="flex items-center gap-2.5 border-b border-border px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
          <Dumbbell className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <p className="font-heading text-sm font-bold">FitClub Pass</p>
          <p className="text-xs text-muted-foreground">Panel de administracion</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = activeSection === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <item.icon className="h-4.5 w-4.5" />
              {item.label}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-border px-3 py-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
          Volver a la app
        </Link>
      </div>
    </aside>
  )
}
