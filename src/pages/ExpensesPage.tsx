import { useState } from 'react'
import { motion } from 'framer-motion'
import { AppShell } from '../components/layout/AppShell.tsx'
import { ExpenseList } from '../components/expenses/ExpenseList.tsx'
import { QuickAddBar } from '../components/expenses/QuickAddBar.tsx'
import { QuickAddSettings } from '../components/expenses/QuickAddSettings.tsx'
import { useExpenses } from '../hooks/useExpenses.ts'
import { useCategories } from '../hooks/useCategories.ts'
import { useAuthContext } from '../context/AuthContext.tsx'
import { useStreaks } from '../hooks/useStreaks.ts'
import { useSearch } from '../hooks/useSearch.ts'
import { Card } from '../components/ui/Card.tsx'
import { formatPHP } from '../lib/utils.ts'
import { Calendar, ChevronDown, Receipt } from 'lucide-react'
import { useMemo } from 'react'
import { startOfMonth, endOfMonth, isWithinInterval, parseISO } from 'date-fns'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
}

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
}

export function ExpensesPage() {
  const { user } = useAuthContext()
  const { expenses, loading, addExpense, updateExpense, deleteExpense } = useExpenses()
  const { categories } = useCategories()
  const { updateStreak } = useStreaks()
  const { query } = useSearch()
  const [showQuickSettings, setShowQuickSettings] = useState(false)

  const handleAdd = async (data: Parameters<typeof addExpense>[0]) => {
    const result = await addExpense(data)
    if (user) await updateStreak(user.id)
    return result
  }

  const handleQuickAdd = async (data: { user_id: string; amount: number; merchant: string; category_id: string | null; date: string; description: string | null; is_recurring: boolean; recurring_day: number | null; receipt_url: string | null }) => {
    await addExpense({ ...data, user_id: user?.id ?? '' })
    if (user) await updateStreak(user.id)
  }

  const monthlyTotal = useMemo(() => {
    const now = new Date()
    return expenses
      .filter(e => isWithinInterval(parseISO(e.date), { start: startOfMonth(now), end: endOfMonth(now) }))
      .reduce((sum, e) => sum + Number(e.amount), 0)
  }, [expenses])

  const todayTotal = useMemo(() => {
    const today = new Date().toISOString().split('T')[0]
    return expenses
      .filter(e => e.date === today)
      .reduce((sum, e) => sum + Number(e.amount), 0)
  }, [expenses])

  return (
    <AppShell>
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
        {/* Header */}
        <motion.div variants={sectionVariants}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-sw-text">Expenses</h2>
              <p className="text-sm text-sw-muted mt-0.5">Track and manage your spending</p>
            </div>
          </div>
        </motion.div>

        {/* Quick Add Bar */}
        <motion.div variants={sectionVariants}>
          <QuickAddBar
            categories={categories}
            onAdd={handleQuickAdd}
            onOpenSettings={() => setShowQuickSettings(true)}
          />
        </motion.div>

        {/* Quick Stats */}
        <motion.div variants={sectionVariants}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card hover className="relative overflow-hidden">
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-sw-danger/8 blur-2xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-sw-danger/10 flex items-center justify-center">
                    <ChevronDown size={16} className="text-sw-danger" />
                  </div>
                  <span className="text-xs text-sw-muted font-medium">This Month</span>
                </div>
                <p className="text-2xl font-bold text-sw-text font-poppins tabular-nums">{formatPHP(monthlyTotal)}</p>
              </div>
            </Card>

            <Card hover className="relative overflow-hidden">
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-sw-accent/8 blur-2xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-sw-accent/10 flex items-center justify-center">
                    <Calendar size={16} className="text-sw-accent" />
                  </div>
                  <span className="text-xs text-sw-muted font-medium">Today</span>
                </div>
                <p className="text-2xl font-bold text-sw-text font-poppins tabular-nums">{formatPHP(todayTotal)}</p>
              </div>
            </Card>

            <Card hover className="relative overflow-hidden">
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-sw-warning/8 blur-2xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-sw-warning/10 flex items-center justify-center">
                    <Receipt size={16} className="text-sw-warning" />
                  </div>
                  <span className="text-xs text-sw-muted font-medium">Transactions</span>
                </div>
                <p className="text-2xl font-bold text-sw-text font-poppins tabular-nums">{expenses.length}</p>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Expense List */}
        <motion.div variants={sectionVariants}>
          <ExpenseList
            expenses={expenses}
            categories={categories}
            userId={user?.id ?? ''}
            loading={loading}
            onAdd={handleAdd}
            onUpdate={updateExpense}
            onDelete={deleteExpense}
            externalSearch={query}
          />
        </motion.div>

        {/* Quick Add Settings Modal */}
        <QuickAddSettings open={showQuickSettings} onClose={() => setShowQuickSettings(false)} />
      </motion.div>
    </AppShell>
  )
}
