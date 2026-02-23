"use client"

import { useState } from "react"
import { Search, Plus, MoreHorizontal, Pencil, Trash2, Clock, Users as UsersIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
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
import { allClasses, gyms } from "@/lib/admin-data"
import { classTypes, type ClassItem } from "@/lib/data"

export function AdminClasses() {
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState("Todas")
  const [classList, setClassList] = useState<ClassItem[]>(allClasses)
  const [showDialog, setShowDialog] = useState(false)
  const [editing, setEditing] = useState<ClassItem | null>(null)
  const [formName, setFormName] = useState("")
  const [formInstructor, setFormInstructor] = useState("")
  const [formType, setFormType] = useState("")
  const [formTime, setFormTime] = useState("")
  const [formDuration, setFormDuration] = useState("")
  const [formSpots, setFormSpots] = useState("")
  const [formGymId, setFormGymId] = useState("")

  const filtered = classList.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.instructor.toLowerCase().includes(search.toLowerCase()) ||
      c.gymName.toLowerCase().includes(search.toLowerCase())
    const matchType = typeFilter === "Todas" || c.type === typeFilter
    return matchSearch && matchType
  })

  function openNew() {
    setEditing(null)
    setFormName("")
    setFormInstructor("")
    setFormType("")
    setFormTime("")
    setFormDuration("")
    setFormSpots("")
    setFormGymId("")
    setShowDialog(true)
  }

  function openEdit(cls: ClassItem) {
    setEditing(cls)
    setFormName(cls.name)
    setFormInstructor(cls.instructor)
    setFormType(cls.type)
    setFormTime(cls.time)
    setFormDuration(cls.duration)
    setFormSpots(String(cls.spots))
    setFormGymId(cls.gymId)
    setShowDialog(true)
  }

  function handleSave() {
    if (!formName.trim()) return
    const gym = gyms.find((g) => g.id === formGymId)
    if (editing) {
      setClassList((prev) =>
        prev.map((c) =>
          c.id === editing.id
            ? {
                ...c,
                name: formName,
                instructor: formInstructor,
                type: formType,
                time: formTime,
                duration: formDuration,
                spots: Number(formSpots) || 0,
                gymId: formGymId,
                gymName: gym?.name || c.gymName,
              }
            : c
        )
      )
    } else {
      const newClass: ClassItem = {
        id: `new-${Date.now()}`,
        name: formName,
        instructor: formInstructor,
        gymId: formGymId,
        gymName: gym?.name || "",
        type: formType,
        time: formTime,
        duration: formDuration,
        spots: Number(formSpots) || 0,
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
      }
      setClassList((prev) => [...prev, newClass])
    }
    setShowDialog(false)
  }

  function handleDelete(id: string) {
    setClassList((prev) => prev.filter((c) => c.id !== id))
  }

  const typeBadgeColor: Record<string, string> = {
    Yoga: "bg-emerald-100 text-emerald-700",
    Funcional: "bg-blue-100 text-blue-700",
    Pilates: "bg-pink-100 text-pink-700",
    Boxeo: "bg-orange-100 text-orange-700",
    CrossFit: "bg-red-100 text-red-700",
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-xl font-bold">Clases</h2>
          <p className="text-sm text-muted-foreground">
            {classList.length} clases disponibles en la plataforma
          </p>
        </div>
        <Button onClick={openNew} className="gap-2">
          <Plus className="h-4 w-4" />
          Agregar clase
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar clase, instructor o gimnasio..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {classTypes.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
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
                <TableHead>Clase</TableHead>
                <TableHead className="hidden sm:table-cell">Tipo</TableHead>
                <TableHead className="hidden md:table-cell">Gimnasio</TableHead>
                <TableHead className="hidden sm:table-cell">Horario</TableHead>
                <TableHead className="hidden md:table-cell">Cupos</TableHead>
                <TableHead className="w-12">
                  <span className="sr-only">Acciones</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((cls) => (
                <TableRow key={cls.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{cls.name}</p>
                      <p className="text-xs text-muted-foreground">{cls.instructor}</p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${typeBadgeColor[cls.type] || "bg-secondary text-secondary-foreground"}`}
                    >
                      {cls.type}
                    </span>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                    {cls.gymName}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {cls.time} ({cls.duration})
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <div className="flex items-center gap-1 text-sm">
                      <UsersIcon className="h-3.5 w-3.5 text-muted-foreground" />
                      {cls.spots}
                    </div>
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
                        <DropdownMenuItem className="gap-2" onClick={() => openEdit(cls)}>
                          <Pencil className="h-4 w-4" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="gap-2 text-destructive"
                          onClick={() => handleDelete(cls.id)}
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
                    No se encontraron clases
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
            <DialogTitle>{editing ? "Editar clase" : "Agregar clase"}</DialogTitle>
            <DialogDescription>
              {editing
                ? "Modifica los datos de la clase seleccionada."
                : "Completa los datos para crear una nueva clase."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 gap-4 py-2 sm:grid-cols-2">
            <div className="flex flex-col gap-2 sm:col-span-2">
              <Label htmlFor="class-name">Nombre de la clase</Label>
              <Input
                id="class-name"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="Ej. Yoga Vinyasa"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="class-instructor">Instructor</Label>
              <Input
                id="class-instructor"
                value={formInstructor}
                onChange={(e) => setFormInstructor(e.target.value)}
                placeholder="Nombre del instructor"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="class-type">Tipo</Label>
              <Select value={formType} onValueChange={setFormType}>
                <SelectTrigger id="class-type">
                  <SelectValue placeholder="Seleccionar tipo" />
                </SelectTrigger>
                <SelectContent>
                  {classTypes.filter((t) => t !== "Todas").map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="class-gym">Gimnasio</Label>
              <Select value={formGymId} onValueChange={setFormGymId}>
                <SelectTrigger id="class-gym">
                  <SelectValue placeholder="Seleccionar gimnasio" />
                </SelectTrigger>
                <SelectContent>
                  {gyms.map((g) => (
                    <SelectItem key={g.id} value={g.id}>
                      {g.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="class-time">Horario</Label>
              <Input
                id="class-time"
                value={formTime}
                onChange={(e) => setFormTime(e.target.value)}
                placeholder="Ej. 07:00"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="class-duration">Duracion</Label>
              <Input
                id="class-duration"
                value={formDuration}
                onChange={(e) => setFormDuration(e.target.value)}
                placeholder="Ej. 60 min"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="class-spots">Cupos disponibles</Label>
              <Input
                id="class-spots"
                type="number"
                value={formSpots}
                onChange={(e) => setFormSpots(e.target.value)}
                placeholder="Ej. 10"
              />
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
