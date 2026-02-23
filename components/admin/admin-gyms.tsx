"use client"

import { useState } from "react"
import { MapPin, Star, Search, Plus, MoreHorizontal, Eye, Pencil, Trash2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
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
import { gyms } from "@/lib/admin-data"
import type { Gym } from "@/lib/data"

export function AdminGyms() {
  const [search, setSearch] = useState("")
  const [gymList, setGymList] = useState<Gym[]>(gyms)
  const [showDialog, setShowDialog] = useState(false)
  const [editing, setEditing] = useState<Gym | null>(null)
  const [formName, setFormName] = useState("")
  const [formAddress, setFormAddress] = useState("")
  const [formNeighborhood, setFormNeighborhood] = useState("")

  const filtered = gymList.filter(
    (g) =>
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.neighborhood.toLowerCase().includes(search.toLowerCase())
  )

  function openNew() {
    setEditing(null)
    setFormName("")
    setFormAddress("")
    setFormNeighborhood("")
    setShowDialog(true)
  }

  function openEdit(gym: Gym) {
    setEditing(gym)
    setFormName(gym.name)
    setFormAddress(gym.address)
    setFormNeighborhood(gym.neighborhood)
    setShowDialog(true)
  }

  function handleSave() {
    if (!formName.trim()) return
    if (editing) {
      setGymList((prev) =>
        prev.map((g) =>
          g.id === editing.id
            ? { ...g, name: formName, address: formAddress, neighborhood: formNeighborhood }
            : g
        )
      )
    } else {
      const newGym: Gym = {
        id: `new-${Date.now()}`,
        name: formName,
        address: formAddress,
        neighborhood: formNeighborhood,
        description: "",
        classTypes: [],
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
        gallery: [],
        rating: 0,
        classes: [],
      }
      setGymList((prev) => [...prev, newGym])
    }
    setShowDialog(false)
  }

  function handleDelete(id: string) {
    setGymList((prev) => prev.filter((g) => g.id !== id))
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-xl font-bold">Gimnasios</h2>
          <p className="text-sm text-muted-foreground">
            Administra los {gymList.length} gimnasios de la red
          </p>
        </div>
        <Button onClick={openNew} className="gap-2">
          <Plus className="h-4 w-4" />
          Agregar gimnasio
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar por nombre o colonia..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Table */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Gimnasio</TableHead>
                <TableHead className="hidden md:table-cell">Colonia</TableHead>
                <TableHead className="hidden sm:table-cell">Tipos de clase</TableHead>
                <TableHead className="hidden sm:table-cell">Rating</TableHead>
                <TableHead className="hidden md:table-cell">Clases</TableHead>
                <TableHead className="w-12">
                  <span className="sr-only">Acciones</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((gym) => (
                <TableRow key={gym.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={gym.image || "/placeholder.svg"}
                        alt={gym.name}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-medium">{gym.name}</p>
                        <p className="text-xs text-muted-foreground md:hidden">
                          {gym.neighborhood}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      {gym.neighborhood}
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {gym.classTypes.map((type) => (
                        <Badge key={type} variant="secondary" className="text-xs">
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <div className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{gym.rating}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <span className="text-sm">{gym.classes.length}</span>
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
                          <Eye className="h-4 w-4" />
                          Ver detalle
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2" onClick={() => openEdit(gym)}>
                          <Pencil className="h-4 w-4" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="gap-2 text-destructive"
                          onClick={() => handleDelete(gym.id)}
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
                    No se encontraron gimnasios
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
            <DialogTitle>{editing ? "Editar gimnasio" : "Agregar gimnasio"}</DialogTitle>
            <DialogDescription>
              {editing
                ? "Modifica los datos del gimnasio seleccionado."
                : "Completa los datos para registrar un nuevo gimnasio."}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="gym-name">Nombre</Label>
              <Input
                id="gym-name"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="Nombre del gimnasio"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="gym-address">Direccion</Label>
              <Input
                id="gym-address"
                value={formAddress}
                onChange={(e) => setFormAddress(e.target.value)}
                placeholder="Direccion completa"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="gym-neighborhood">Colonia</Label>
              <Input
                id="gym-neighborhood"
                value={formNeighborhood}
                onChange={(e) => setFormNeighborhood(e.target.value)}
                placeholder="Ej. Roma Norte"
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
