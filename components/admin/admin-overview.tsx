"use client"

import {
  Users,
  Dumbbell,
  CalendarDays,
  DollarSign,
  TrendingUp,
  Activity,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
} from "recharts"
import {
  dashboardStats,
  monthlyRevenue,
  membersByPlan,
  weeklyVisits,
  reservations,
} from "@/lib/admin-data"

const revenueConfig: ChartConfig = {
  ingresos: {
    label: "Ingresos",
    color: "hsl(var(--chart-1))",
  },
}

const visitsConfig: ChartConfig = {
  visitas: {
    label: "Visitas",
    color: "hsl(var(--chart-2))",
  },
}

const planConfig: ChartConfig = {
  miembros: {
    label: "Miembros",
  },
  Basico: {
    label: "Basico",
    color: "hsl(var(--chart-3))",
  },
  Premium: {
    label: "Premium",
    color: "hsl(var(--chart-1))",
  },
  Elite: {
    label: "Elite",
    color: "hsl(var(--chart-2))",
  },
}

export function AdminOverview() {
  const todayReservations = reservations.filter(
    (r) => r.date === "2026-02-06"
  )

  return (
    <div className="flex flex-col gap-6">
      {/* Stats grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent">
              <Users className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Miembros activos</p>
              <p className="text-2xl font-bold">
                {dashboardStats.activeMembers.toLocaleString()}
              </p>
              <p className="text-xs text-primary">
                +{dashboardStats.memberGrowth}% este mes
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent">
              <DollarSign className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Ingresos del mes</p>
              <p className="text-2xl font-bold">
                ${(dashboardStats.revenue / 1000).toFixed(0)}k
              </p>
              <p className="text-xs text-primary">
                <TrendingUp className="mr-0.5 inline h-3 w-3" />
                +5.2% vs. mes anterior
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent">
              <CalendarDays className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Reservas hoy</p>
              <p className="text-2xl font-bold">
                {dashboardStats.reservationsToday}
              </p>
              <p className="text-xs text-muted-foreground">
                {todayReservations.filter((r) => r.status === "Confirmada")
                  .length}{" "}
                confirmadas
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent">
              <Activity className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tasa de ocupacion</p>
              <p className="text-2xl font-bold">
                {dashboardStats.occupancyRate}%
              </p>
              <p className="text-xs text-muted-foreground">
                {dashboardStats.totalGyms} gimnasios /{" "}
                {dashboardStats.totalClasses} clases
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Revenue chart */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="font-heading text-base font-semibold">
              Ingresos mensuales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={revenueConfig} className="h-64 w-full">
              <BarChart data={monthlyRevenue} accessibilityLayer>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${v / 1000}k`}
                  width={55}
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value) =>
                        `$${Number(value).toLocaleString()} MXN`
                      }
                    />
                  }
                />
                <Bar
                  dataKey="ingresos"
                  fill="var(--color-ingresos)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Weekly visits chart */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="font-heading text-base font-semibold">
              Visitas semanales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={visitsConfig} className="h-64 w-full">
              <LineChart data={weeklyVisits} accessibilityLayer>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis tickLine={false} axisLine={false} width={35} />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value) => `${value} visitas`}
                    />
                  }
                />
                <Line
                  type="monotone"
                  dataKey="visitas"
                  stroke="var(--color-visitas)"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "var(--color-visitas)" }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Members by plan */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="font-heading text-base font-semibold">
              Miembros por plan
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <ChartContainer
              config={planConfig}
              className="mx-auto aspect-square h-52"
            >
              <PieChart>
                <Pie
                  data={membersByPlan}
                  dataKey="miembros"
                  nameKey="plan"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                >
                  {membersByPlan.map((entry) => (
                    <Cell key={entry.plan} fill={entry.fill} />
                  ))}
                </Pie>
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value) => `${value} miembros`}
                    />
                  }
                />
              </PieChart>
            </ChartContainer>
            <div className="flex gap-4 pt-2">
              {membersByPlan.map((p) => (
                <div key={p.plan} className="flex items-center gap-1.5">
                  <div
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: p.fill }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {p.plan} ({p.miembros})
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent reservations */}
        <Card className="border-0 shadow-sm lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="font-heading text-base font-semibold">
              Reservas recientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {reservations.slice(0, 6).map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between rounded-lg border border-border/50 p-3"
                >
                  <div className="flex flex-col gap-0.5">
                    <p className="text-sm font-medium">{r.memberName}</p>
                    <p className="text-xs text-muted-foreground">
                      {r.className} - {r.gymName}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-0.5">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                        r.status === "Confirmada"
                          ? "bg-accent text-accent-foreground"
                          : r.status === "Completada"
                            ? "bg-primary/10 text-primary"
                            : r.status === "Cancelada"
                              ? "bg-destructive/10 text-destructive"
                              : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {r.status}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {r.date} - {r.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
