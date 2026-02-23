import { gyms, allClasses } from "./data"

export interface Member {
  id: string
  name: string
  email: string
  plan: "Basico" | "Premium" | "Elite"
  status: "Activo" | "Inactivo" | "Pendiente"
  joinDate: string
  visits: number
  avatar: string
}

export interface Reservation {
  id: string
  memberId: string
  memberName: string
  classId: string
  className: string
  gymName: string
  date: string
  time: string
  status: "Confirmada" | "Cancelada" | "Completada" | "No asistio"
}

export interface DashboardStats {
  totalMembers: number
  activeMembers: number
  totalGyms: number
  totalClasses: number
  reservationsToday: number
  revenue: number
  memberGrowth: number
  occupancyRate: number
}

export const members: Member[] = [
  {
    id: "m1",
    name: "Juan Perez",
    email: "juan.perez@email.com",
    plan: "Premium",
    status: "Activo",
    joinDate: "2024-01-15",
    visits: 48,
    avatar: "JP",
  },
  {
    id: "m2",
    name: "Maria Gonzalez",
    email: "maria.gonzalez@email.com",
    plan: "Elite",
    status: "Activo",
    joinDate: "2023-11-20",
    visits: 92,
    avatar: "MG",
  },
  {
    id: "m3",
    name: "Carlos Rodriguez",
    email: "carlos.rod@email.com",
    plan: "Basico",
    status: "Activo",
    joinDate: "2024-06-10",
    visits: 15,
    avatar: "CR",
  },
  {
    id: "m4",
    name: "Ana Martinez",
    email: "ana.martinez@email.com",
    plan: "Premium",
    status: "Inactivo",
    joinDate: "2024-03-05",
    visits: 30,
    avatar: "AM",
  },
  {
    id: "m5",
    name: "Diego Lopez",
    email: "diego.lopez@email.com",
    plan: "Elite",
    status: "Activo",
    joinDate: "2023-08-12",
    visits: 120,
    avatar: "DL",
  },
  {
    id: "m6",
    name: "Sofia Hernandez",
    email: "sofia.hdez@email.com",
    plan: "Premium",
    status: "Activo",
    joinDate: "2024-02-28",
    visits: 35,
    avatar: "SH",
  },
  {
    id: "m7",
    name: "Roberto Diaz",
    email: "roberto.diaz@email.com",
    plan: "Basico",
    status: "Pendiente",
    joinDate: "2025-01-20",
    visits: 0,
    avatar: "RD",
  },
  {
    id: "m8",
    name: "Laura Vega",
    email: "laura.vega@email.com",
    plan: "Premium",
    status: "Activo",
    joinDate: "2024-09-14",
    visits: 22,
    avatar: "LV",
  },
  {
    id: "m9",
    name: "Fernando Torres",
    email: "fernando.t@email.com",
    plan: "Elite",
    status: "Activo",
    joinDate: "2023-05-30",
    visits: 156,
    avatar: "FT",
  },
  {
    id: "m10",
    name: "Patricia Ruiz",
    email: "patricia.ruiz@email.com",
    plan: "Basico",
    status: "Inactivo",
    joinDate: "2024-07-18",
    visits: 8,
    avatar: "PR",
  },
]

export const reservations: Reservation[] = [
  {
    id: "r1",
    memberId: "m1",
    memberName: "Juan Perez",
    classId: "c1",
    className: "Yoga Vinyasa",
    gymName: "Iron Temple CDMX",
    date: "2026-02-06",
    time: "07:00",
    status: "Confirmada",
  },
  {
    id: "r2",
    memberId: "m2",
    memberName: "Maria Gonzalez",
    classId: "c2",
    className: "Funcional HIIT",
    gymName: "Iron Temple CDMX",
    date: "2026-02-06",
    time: "08:30",
    status: "Confirmada",
  },
  {
    id: "r3",
    memberId: "m5",
    memberName: "Diego Lopez",
    classId: "c9",
    className: "WOD del Dia",
    gymName: "CrossCore Arena",
    date: "2026-02-06",
    time: "06:00",
    status: "Completada",
  },
  {
    id: "r4",
    memberId: "m6",
    memberName: "Sofia Hernandez",
    classId: "c3",
    className: "Pilates Mat",
    gymName: "Zen Studio",
    date: "2026-02-06",
    time: "09:00",
    status: "Confirmada",
  },
  {
    id: "r5",
    memberId: "m3",
    memberName: "Carlos Rodriguez",
    classId: "c5",
    className: "Box Fitness",
    gymName: "Power Box Gym",
    date: "2026-02-05",
    time: "11:00",
    status: "Completada",
  },
  {
    id: "r6",
    memberId: "m4",
    memberName: "Ana Martinez",
    classId: "c7",
    className: "Power Yoga",
    gymName: "Vida Fitness",
    date: "2026-02-05",
    time: "07:30",
    status: "Cancelada",
  },
  {
    id: "r7",
    memberId: "m8",
    memberName: "Laura Vega",
    classId: "c4",
    className: "Yoga Restaurativo",
    gymName: "Zen Studio",
    date: "2026-02-06",
    time: "10:00",
    status: "Confirmada",
  },
  {
    id: "r8",
    memberId: "m9",
    memberName: "Fernando Torres",
    classId: "c10",
    className: "Circuito Funcional",
    gymName: "CrossCore Arena",
    date: "2026-02-06",
    time: "17:00",
    status: "Confirmada",
  },
  {
    id: "r9",
    memberId: "m2",
    memberName: "Maria Gonzalez",
    classId: "c8",
    className: "Pilates Reformer",
    gymName: "Vida Fitness",
    date: "2026-02-05",
    time: "14:00",
    status: "No asistio",
  },
  {
    id: "r10",
    memberId: "m5",
    memberName: "Diego Lopez",
    classId: "c6",
    className: "Funcional Total Body",
    gymName: "Power Box Gym",
    date: "2026-02-04",
    time: "12:00",
    status: "Completada",
  },
]

export const dashboardStats: DashboardStats = {
  totalMembers: 1247,
  activeMembers: 985,
  totalGyms: gyms.length,
  totalClasses: allClasses.length,
  reservationsToday: 86,
  revenue: 892500,
  memberGrowth: 12.5,
  occupancyRate: 73,
}

export const monthlyRevenue = [
  { month: "Sep", ingresos: 720000 },
  { month: "Oct", ingresos: 780000 },
  { month: "Nov", ingresos: 810000 },
  { month: "Dic", ingresos: 850000 },
  { month: "Ene", ingresos: 870000 },
  { month: "Feb", ingresos: 892500 },
]

export const membersByPlan = [
  { plan: "Basico", miembros: 312, fill: "hsl(var(--chart-3))" },
  { plan: "Premium", miembros: 598, fill: "hsl(var(--chart-1))" },
  { plan: "Elite", miembros: 337, fill: "hsl(var(--chart-2))" },
]

export const weeklyVisits = [
  { day: "Lun", visitas: 145 },
  { day: "Mar", visitas: 132 },
  { day: "Mie", visitas: 158 },
  { day: "Jue", visitas: 141 },
  { day: "Vie", visitas: 168 },
  { day: "Sab", visitas: 112 },
  { day: "Dom", visitas: 78 },
]

export { gyms, allClasses }
