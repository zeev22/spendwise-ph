import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { Card } from '../ui/Card.tsx'
import { Skeleton } from '../ui/Skeleton.tsx'
import { formatPHP } from '../../lib/utils.ts'
import type { Debt } from '../../lib/database.types'

interface DebtChartProps {
  debts: Debt[]
  loading?: boolean
}

export function DebtChart({ debts, loading }: DebtChartProps) {
  const data = useMemo(() => {
    const grouped: Record<string, { total: number; count: number }> = {}
    debts.filter(d => d.status !== 'paid').forEach(d => {
      const type = d.debt_type
      if (!grouped[type]) grouped[type] = { total: 0, count: 0 }
      grouped[type].total += Number(d.total_amount) - Number(d.amount_paid)
      grouped[type].count += 1
    })
    return Object.entries(grouped).map(([type, { total, count }]) => ({
      type: type.replace('_', ' '),
      total,
      count,
    }))
  }, [debts])

  if (loading) {
    return (
      <Card>
        <Skeleton className="h-5 w-32 mb-4" />
        <Skeleton className="h-48 w-full" />
      </Card>
    )
  }

  if (data.length === 0) {
    return (
      <Card>
        <h3 className="text-sm font-semibold text-sw-text mb-4">Debt by Type</h3>
        <p className="text-sm text-sw-muted text-center py-8">No active debts to chart</p>
      </Card>
    )
  }

  return (
    <Card>
      <h3 className="text-sm font-semibold text-sw-text mb-4">Debt by Type</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} layout="vertical" margin={{ left: 10, right: 10 }}>
          <XAxis type="number" tick={{ fill: 'var(--sw-muted)', fontSize: 11 }} axisLine={{ stroke: 'var(--sw-border)' }} tickFormatter={(v) => `₱${(v / 1000).toFixed(0)}k`} />
          <YAxis type="category" dataKey="type" tick={{ fill: 'var(--sw-muted)', fontSize: 11 }} width={80} axisLine={{ stroke: 'var(--sw-border)' }} />
          <Tooltip
            contentStyle={{ backgroundColor: 'var(--sw-card)', border: '1px solid var(--sw-border)', borderRadius: 12, fontSize: 12 }}
            formatter={(value: unknown) => [formatPHP(Number(value)), 'Total']}
            labelStyle={{ color: 'var(--sw-text)' }}
          />
          <Bar dataKey="total" radius={[0, 8, 8, 0]} animationDuration={1200} animationEasing="ease-out">
            {data.map((_, i) => (
              <Cell key={i} fill={i % 2 === 0 ? '#9B7FB6' : '#C9B8D8'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
