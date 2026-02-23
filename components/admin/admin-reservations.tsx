"use client"

import { useState } from "react"
import { Search, Calendar, Clock, Filter } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { reservations } from "@/lib/admin-data"

export function AdminReservations() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("Todas")
  const [dateFilter, setDateFilter] = useState("Todas")

  const uniqueDates = [...new Set(reservations.map((r) => r.date))].sort().reverse()

  const filtered = reservations.filter((r) => {
    const matchSearch =
      r.memberName.toLowerCase().includes(search.toLowerCase()) ||
      r.className.toLowerCase().includes(search.toLowerCase()) ||
      r.gymName.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === "Todas" || r.status === statusFilter
    const matchDate = dateFilter === "Todas" || r.date === dateFilter
    return matchSearch && matchStatus && matchDate
  })

  const statusColor: Record<string, string> = {
    Confirmada: "bg-accent text-accent-foreground",
    Completada: "bg-emerald-100 text-emerald-700",
    Cancelada: "bg-red-100 text-red-700",
    "No asistio": "bg-yellow-100 text-yellow-700",
  }

  const statusCounts = {
    Confirmada: reservations.filter((r) => r.status === "Confirmada").length,
    Completada: reservations.filter((r) => r.status === "Completada").length,
    Cancelada: reservations.filter((r) => r.status === "Cancelada").length,
    "No asistio": reservations.filter((r) => r.status === "No asistio").length,
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h2 className="font-heading text-xl font-bold">Reservas</h2>
        <p className="text-sm text-muted-foreground">
          {reservations.length} reservas registradas en el sistema
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(Object.entries(statusCounts) as [string, number][]).map(([status, count]) => (
          <Card key={status} className="border-0 shadow-sm">
            <CardContent className="flex flex-col items-center gap-1 p-4">
              <span
                className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColor[status]}`}
              >
                {status}
              </span>
              <p className="text-2xl font-bold">{count}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar miembro, clase o gimnasio..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Todas">Todos los estados</SelectItem>
            <SelectItem value="Confirmada">Confirmada</SelectItem>
            <SelectItem value="Completada">Completada</SelectItem>
            <SelectItem value="Cancelada">Cancelada</SelectItem>
            <SelectItem value="No asistio">No asistio</SelectItem>
          </SelectContent>
        </Select>
        <Select value={dateFilter} onValueChange={setDateFilter}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Todas">Todas las fechas</SelectItem>
            {uniqueDates.map((d) => (
              <SelectItem key={d} value={d}>
                {new Date(d).toLocaleDateString("es-MX", {
                  day: "numeric",
                  month: "short",
                })}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Miembro</TableHead>
                <TableHead>Clase</TableHead>
                <TableHead className="hidden md:table-cell">Gimnasio</TableHead>
                <TableHead className="hidden sm:table-cell">Fecha</TableHead>
                <TableHead className="hidden sm:table-cell">Hora</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((r) => {
                const initials = r.memberName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()
                  .slice(0, 2)
                return (
                  <TableRow key={r.id}>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-accent text-accent-foreground text-[10px]">
                            {initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">{r.memberName}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{r.className}</TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                      {r.gymName}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(r.date).toLocaleDateString("es-MX", {
                          day: "numeric",
                          month: "short",
                        })}
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" />
                        {r.time}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColor[r.status]}`}
                      >
                        {r.status}
                      </span>
                    </TableCell>
                  </TableRow>
                )
              })}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                    No se encontraron reservas
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
