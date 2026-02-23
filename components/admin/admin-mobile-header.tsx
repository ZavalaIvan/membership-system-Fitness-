"use client"

import { useState } from "react"
import {
  Menu,
  X,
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

interface AdminMobileHeaderProps {
  activeSection: string
  onNavigate: (section: string) => void
}

export function AdminMobileHeader({ activeSection, onNavigate }: AdminMobileHeaderProps) {
  const [open, setOpen] = useState(false)
  const activeItem = navItems.find((i) => i.id === activeSection)

  return (
    <>
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-card px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Dumbbell className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-heading text-sm font-bold">
            {activeItem?.label || "Admin"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-secondary"
          aria-label="Abrir menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile menu overlay */}
      {open && (
        <div className="fixed inset-0 z-30 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/20"
            onClick={() => setOpen(false)}
            onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
            role="button"
            tabIndex={0}
            aria-label="Cerrar menu"
          />
          <nav className="absolute left-0 top-[57px] w-64 border-r border-border bg-card shadow-lg">
            <div className="flex flex-col gap-1 p-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onNavigate(item.id)
                      setOpen(false)
                    }}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </button>
                )
              })}
            </div>
            <div className="border-t border-border p-3">
              <Link
                href="/"
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
                Volver a la app
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
