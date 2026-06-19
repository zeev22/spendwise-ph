import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { Card } from '../ui/Card.tsx'
import { Skeleton } from '../ui/Skeleton.tsx'
import { formatPHP } from '../../lib/utils.ts'
import type { Expense, Category } from '../../lib/database.types'

interface CategoryBarChartProps {
  expenses: Expense[]
  categories: Category[]
  loading?: boolean
}

export function CategoryBarChart({ expenses, categories, loading }: CategoryBarChartProps) {
  const data = useMemo(() => {
    const grouped: Record<string, number> = {}
    expenses.forEach(e => {
      const cat = categories.find(c => c.id === e.category_id)
      const name = cat?.name || 'Uncategorized'
      grouped[name] = (grouped[name] || 0) + Number(e.amount)
    })
    return Object.entries(grouped)
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 7)
  }, [expenses, categories])

  if (loading) {
    return (
      <Card>
        <Skeleton className="h-5 w-32 mb-4" />
        <Skeleton className="h-48 w-full" />
      </Card>
    )
  }

  return (
    <Card>
      <h3 className="text-sm font-semibold text-sw-text mb-4">Spending by Category</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ left: -10, right: 10 }}>
          <XAxis dataKey="name" tick={{ fill: 'var(--sw-muted)', fontSize: 10 }} axisLine={{ stroke: 'var(--sw-border)' }} />
          <YAxis tick={{ fill: 'var(--sw-muted)', fontSize: 10 }} axisLine={{ stroke: 'var(--sw-border)' }} tickFormatter={(v) => `₱${(v / 1000).toFixed(0)}k`} />
          <Tooltip
            contentStyle={{ backgroundColor: 'var(--sw-card)', border: '1px solid var(--sw-border)', borderRadius: 12, fontSize: 12 }}
            formatter={(value: unknown) => [formatPHP(Number(value)), 'Spent']}
            labelStyle={{ color: 'var(--sw-text)' }}
          />
          <Bar dataKey="total" radius={[8, 8, 0, 0]} animationDuration={1200} animationEasing="ease-out">
            {data.map((_, i) => (
              <Cell key={i} fill={i % 2 === 0 ? '#9B7FB6' : '#C9B8D8'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
