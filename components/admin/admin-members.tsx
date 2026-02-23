"use client"

import { useState } from "react"
import { Search, Plus, MoreHorizontal, Pencil, Trash2, Mail } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { members, type Member } from "@/lib/admin-data"

export function AdminMembers() {
  const [search, setSearch] = useState("")
  const [planFilter, setPlanFilter] = useState("Todos")
  const [statusFilter, setStatusFilter] = useState("Todos")
  const [memberList, setMemberList] = useState<Member[]>(members)
  const [showDialog, setShowDialog] = useState(false)
  const [editing, setEditing] = useState<Member | null>(null)
  const [formName, setFormName] = useState("")
  const [formEmail, setFormEmail] = useState("")
  const [formPlan, setFormPlan] = useState<Member["plan"]>("Basico")
  const [formStatus, setFormStatus] = useState<Member["status"]>("Activo")

  const filtered = memberList.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase())
    const matchPlan = planFilter === "Todos" || m.plan === planFilter
    const matchStatus = statusFilter === "Todos" || m.status === statusFilter
    return matchSearch && matchPlan && matchStatus
  })

  function openNew() {
    setEditing(null)
    setFormName("")
    setFormEmail("")
    setFormPlan("Basico")
    setFormStatus("Activo")
    setShowDialog(true)
  }

  function openEdit(member: Member) {
    setEditing(member)
    setFormName(member.name)
    setFormEmail(member.email)
    setFormPlan(member.plan)
    setFormStatus(member.status)
    setShowDialog(true)
  }

  function handleSave() {
    if (!formName.trim()) return
    if (editing) {
      setMemberList((prev) =>
        prev.map((m) =>
          m.id === editing.id
            ? { ...m, name: formName, email: formEmail, plan: formPlan, status: formStatus }
            : m
        )
      )
    } else {
      const initials = formName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
      const newMember: Member = {
        id: `new-${Date.now()}`,
        name: formName,
        email: formEmail,
        plan: formPlan,
        status: formStatus,
        joinDate: new Date().toISOString().split("T")[0],
        visits: 0,
        avatar: initials,
      }
      setMemberList((prev) => [...prev, newMember])
    }
    setShowDialog(false)
  }

  function handleDelete(id: string) {
    setMemberList((prev) => prev.filter((m) => m.id !== id))
  }

  const statusColor: Record<string, string> = {
    Activo: "bg-emerald-100 text-emerald-700",
    Inactivo: "bg-red-100 text-red-700",
    Pendiente: "bg-yellow-100 text-yellow-700",
  }

  const planColor: Record<string, string> = {
    Basico: "bg-secondary text-secondary-foreground",
    Premium: "bg-accent text-accent-foreground",
    Elite: "bg-primary/10 text-primary",
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-xl font-bold">Miembros</h2>
          <p className="text-sm text-muted-foreground">
            {memberList.filter((m) => m.status === "Activo").length} miembros activos de{" "}
            {memberList.length} registrados
          </p>
        </div>
        <Button onClick={openNew} className="gap-2">
          <Plus className="h-4 w-4" />
          Agregar miembro
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre o email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={planFilter} onValueChange={setPlanFilter}>
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Todos">Todos los planes</SelectItem>
            <SelectItem value="Basico">Basico</SelectItem>
            <SelectItem value="Premium">Premium</SelectItem>
            <SelectItem value="Elite">Elite</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Todos">Todos</SelectItem>
            <SelectItem value="Activo">Activo</SelectItem>
            <SelectItem value="Inactivo">Inactivo</SelectItem>
            <SelectItem value="Pendiente">Pendiente</SelectItem>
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
                <TableHead className="hidden sm:table-cell">Plan</TableHead>
                <TableHead className="hidden sm:table-cell">Estado</TableHead>
                <TableHead className="hidden md:table-cell">Registro</TableHead>
                <TableHead className="hidden md:table-cell">Visitas</TableHead>
                <TableHead className="w-12">
                  <span className="sr-only">Acciones</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((member) => (
                <TableRow key={member.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-accent text-accent-foreground text-xs">
                          {member.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${planColor[member.plan]}`}
                    >
                      {member.plan}
                    </span>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColor[member.status]}`}
                    >
                      {member.status}
                    </span>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                    {new Date(member.joinDate).toLocaleDateString("es-MX", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm">
                    {member.visits}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Acciones</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2">
                          <Mail className="h-4 w-4" />
                          Enviar correo
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2" onClick={() => openEdit(member)}>
                          <Pencil className="h-4 w-4" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="gap-2 text-destructive"
                          onClick={() => handleDelete(member.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                          Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                    No se encontraron miembros
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Editar miembro" : "Agregar miembro"}</DialogTitle>
            <DialogDescription>
              {editing
                ? "Modifica los datos del miembro seleccionado."
                : "Registra un nuevo miembro en la plataforma."}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="member-name">Nombre completo</Label>
              <Input
                id="member-name"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="Nombre completo"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="member-email">Correo electronico</Label>
              <Input
                id="member-email"
                type="email"
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
                placeholder="correo@ejemplo.com"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="member-plan">Plan</Label>
                <Select value={formPlan} onValueChange={(v) => setFormPlan(v as Member["plan"])}>
                  <SelectTrigger id="member-plan">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Basico">Basico</SelectItem>
                    <SelectItem value="Premium">Premium</SelectItem>
                    <SelectItem value="Elite">Elite</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="member-status">Estado</Label>
                <Select
                  value={formStatus}
                  onValueChange={(v) => setFormStatus(v as Member["status"])}
                >
                  <SelectTrigger id="member-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Activo">Activo</SelectItem>
                    <SelectItem value="Inactivo">Inactivo</SelectItem>
                    <SelectItem value="Pendiente">Pendiente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSave}>{editing ? "Guardar cambios" : "Agregar"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
