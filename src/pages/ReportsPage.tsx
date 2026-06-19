import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { startOfWeek, endOfWeek, startOfMonth, endOfMonth, subMonths, isWithinInterval, parseISO } from 'date-fns'
import { BarChart3 } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell.tsx'
import { DateRangeSelector } from '../components/reports/DateRangeSelector.tsx'
import { SummaryMetrics } from '../components/reports/SummaryMetrics.tsx'
import { CategoryBarChart } from '../components/reports/CategoryBarChart.tsx'
import { MonthlyTrendChart } from '../components/reports/MonthlyTrendChart.tsx'
import { TopMerchants } from '../components/reports/TopMerchants.tsx'
import { useExpenses } from '../hooks/useExpenses.ts'
import { useCategories } from '../hooks/useCategories.ts'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
}

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
}

export function ReportsPage() {
  const { expenses, loading } = useExpenses()
  const { categories } = useCategories()
  const [range, setRange] = useState('this_month')

  const filtered = useMemo(() => {
    const now = new Date()
    let start: Date, end: Date
    switch (range) {
      case 'this_week':
        start = startOfWeek(now)
        end = endOfWeek(now)
        break
      case 'this_month':
        start = startOfMonth(now)
        end = endOfMonth(now)
        break
      case 'last_3_months':
        start = startOfMonth(subMonths(now, 2))
        end = endOfMonth(now)
        break
      default:
        start = startOfMonth(now)
        end = endOfMonth(now)
    }
    return expenses.filter(e => {
      const d = parseISO(e.date)
      return isWithinInterval(d, { start, end })
    })
  }, [expenses, range])

  const totalSpent = filtered.reduce((s, e) => s + Number(e.amount), 0)
  const days = Math.max(1, filtered.length > 0 ? new Set(filtered.map(e => e.date)).size : 1)
  const avgDaily = totalSpent / days

  const topCategory = useMemo(() => {
    const grouped: Record<string, number> = {}
    filtered.forEach(e => {
      const cat = categories.find(c => c.id === e.category_id)
      const name = cat?.name || 'Uncategorized'
      grouped[name] = (grouped[name] || 0) + Number(e.amount)
    })
    const sorted = Object.entries(grouped).sort((a, b) => b[1] - a[1])
    return sorted[0]?.[0] || '—'
  }, [filtered, categories])

  return (
    <AppShell>
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
        {/* Header */}
        <motion.div variants={sectionVariants}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sw-accent to-sw-accent-deep flex items-center justify-center shadow-sw-md">
              <BarChart3 size={18} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-sw-text">Reports</h2>
              <p className="text-sm text-sw-muted">Analyze your spending patterns</p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={sectionVariants}>
          <DateRangeSelector active={range} onChange={setRange} />
        </motion.div>

        <motion.div variants={sectionVariants}>
          <SummaryMetrics totalSpent={totalSpent} avgDaily={avgDaily} topCategory={topCategory} savingsRate={0} loading={loading} />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <motion.div variants={sectionVariants}>
            <CategoryBarChart expenses={filtered} categories={categories} loading={loading} />
          </motion.div>
          <motion.div variants={sectionVariants}>
            <MonthlyTrendChart expenses={expenses} loading={loading} />
          </motion.div>
        </div>

        <motion.div variants={sectionVariants}>
          <TopMerchants expenses={filtered} loading={loading} />
        </motion.div>
      </motion.div>
    </AppShell>
  )
}
