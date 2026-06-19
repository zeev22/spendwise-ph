import { useMemo } from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { Card } from '../ui/Card.tsx'
import { Skeleton } from '../ui/Skeleton.tsx'
import { format, eachMonthOfInterval, subMonths } from 'date-fns'
import { formatPHP } from '../../lib/utils.ts'
import type { Expense } from '../../lib/database.types'

interface MonthlyTrendChartProps {
  expenses: Expense[]
  loading?: boolean
}

export function MonthlyTrendChart({ expenses, loading }: MonthlyTrendChartProps) {
  const data = useMemo(() => {
    const now = new Date()
    const months = eachMonthOfInterval({ start: subMonths(now, 5), end: now })
    return months.map(month => {
      const monthExpenses = expenses.filter(e => {
        const d = new Date(e.date)
        return d.getMonth() === month.getMonth() && d.getFullYear() === month.getFullYear()
      })
      const total = monthExpenses.reduce((sum, e) => sum + Number(e.amount), 0)
      return { month: format(month, 'MMM'), total }
    })
  }, [expenses])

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
      <h3 className="text-sm font-semibold text-sw-text mb-4">Monthly Trend</h3>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ left: -10, right: 10 }}>
          <defs>
            <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#9B7FB6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#9B7FB6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="month" tick={{ fill: 'var(--sw-muted)', fontSize: 11 }} axisLine={{ stroke: 'var(--sw-border)' }} />
          <YAxis tick={{ fill: 'var(--sw-muted)', fontSize: 10 }} axisLine={{ stroke: 'var(--sw-border)' }} tickFormatter={(v) => `₱${(v / 1000).toFixed(0)}k`} />
          <Tooltip
            contentStyle={{ backgroundColor: 'var(--sw-card)', border: '1px solid var(--sw-border)', borderRadius: 12, fontSize: 12 }}
            formatter={(value: unknown) => [formatPHP(Number(value)), 'Spent']}
            labelStyle={{ color: 'var(--sw-text)' }}
          />
          <Area type="monotone" dataKey="total" stroke="#9B7FB6" strokeWidth={2} fill="url(#purpleGradient)" animationDuration={1500} animationEasing="ease-out" />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  )
}
