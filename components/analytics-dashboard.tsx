"use client"

import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import type { Project } from "@/lib/types"

interface AnalyticsDashboardProps {
  projects: Project[]
}

export function AnalyticsDashboard({ projects }: AnalyticsDashboardProps) {
  const stats = useMemo(() => {
    const totalProjects = projects.length
    const totalRaised = projects.reduce((sum, p) => sum + p.raised, 0)
    const totalGoal = projects.reduce((sum, p) => sum + p.goal, 0)
    const averageProgress = projects.length > 0 
      ? Math.round((totalRaised / totalGoal) * 100) 
      : 0
    const totalBackers = projects.reduce((sum, p) => sum + (p.backers || 0), 0)

    // Category breakdown
    const categoryBreakdown = projects.reduce((acc: Record<string, number>, p) => {
      acc[p.category] = (acc[p.category] || 0) + p.raised
      return acc
    }, {})

    const categoryData = Object.entries(categoryBreakdown).map(([category, amount]) => ({
      name: category,
      value: amount,
    }))

    // Top projects by amount raised
    const topProjects = [...projects]
      .sort((a, b) => b.raised - a.raised)
      .slice(0, 5)
      .map(p => ({
        name: p.title.length > 15 ? p.title.substring(0, 15) + '...' : p.title,
        raised: p.raised,
        goal: p.goal,
      }))

    // Progress over categories
    const categoryProgress = Object.entries(categoryBreakdown).map(([category, raised]) => {
      const categoryGoal = projects
        .filter(p => p.category === category)
        .reduce((sum, p) => sum + p.goal, 0)
      return {
        category,
        recaudado: Math.round(raised),
        meta: Math.round(categoryGoal),
      }
    })

    const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899']

    return {
      totalProjects,
      totalRaised,
      totalGoal,
      averageProgress,
      totalBackers,
      categoryData,
      topProjects,
      categoryProgress,
      COLORS,
    }
  }, [projects])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total de Proyectos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalProjects}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Recaudado Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalRaised.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Meta Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalGoal.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Progreso Promedio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.averageProgress}%</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recaudación por Categoría</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stats.categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: $${value.toLocaleString()}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {stats.categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={stats.COLORS[index % stats.COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top 5 Proyectos</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stats.topProjects}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Bar dataKey="raised" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Progreso por Categoría</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats.categoryProgress}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
              <Legend />
              <Line type="monotone" dataKey="recaudado" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="meta" stroke="#ef4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
