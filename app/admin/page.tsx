"use client"

import React from "react"

import { useState } from "react"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminMobileHeader } from "@/components/admin/admin-mobile-header"
import { AdminOverview } from "@/components/admin/admin-overview"
import { AdminGyms } from "@/components/admin/admin-gyms"
import { AdminClasses } from "@/components/admin/admin-classes"
import { AdminMembers } from "@/components/admin/admin-members"
import { AdminReservations } from "@/components/admin/admin-reservations"

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState("overview")

  const sections: Record<string, React.ReactNode> = {
    overview: <AdminOverview />,
    gyms: <AdminGyms />,
    classes: <AdminClasses />,
    members: <AdminMembers />,
    reservations: <AdminReservations />,
  }

  const sectionTitles: Record<string, string> = {
    overview: "Resumen general",
    gyms: "Gestion de gimnasios",
    classes: "Gestion de clases",
    members: "Gestion de miembros",
    reservations: "Gestion de reservas",
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <AdminSidebar activeSection={activeSection} onNavigate={setActiveSection} />
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col">
        {/* Mobile header */}
        <AdminMobileHeader activeSection={activeSection} onNavigate={setActiveSection} />

        {/* Content area */}
        <main className="flex-1 overflow-auto">
          <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8 lg:py-8">
            {/* Page title - desktop only */}
            <div className="mb-6 hidden lg:block">
              <h1 className="font-heading text-2xl font-bold">
                {sectionTitles[activeSection]}
              </h1>
              <p className="text-sm text-muted-foreground">
                Panel de administracion de FitClub Pass
              </p>
            </div>

            {sections[activeSection]}
          </div>
        </main>
      </div>
    </div>
  )
}
