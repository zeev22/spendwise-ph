import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { startOfMonth, endOfMonth, isWithinInterval, parseISO } from 'date-fns'
import { AppShell } from '../components/layout/AppShell.tsx'
import { SummaryCards } from '../components/dashboard/SummaryCards.tsx'
import { ProgressRings } from '../components/dashboard/ProgressRings.tsx'
import { RecentTransactions } from '../components/dashboard/RecentTransactions.tsx'
import { UpcomingBills } from '../components/dashboard/UpcomingBills.tsx'
import { BanksMiniGrid } from '../components/dashboard/BanksMiniGrid.tsx'
import { DebtsMiniCard } from '../components/dashboard/DebtsMiniCard.tsx'
import { CalendarWidget } from '../components/dashboard/CalendarWidget.tsx'
import { StreakBadge } from '../components/dashboard/StreakBadge.tsx'

import { useExpenses } from '../hooks/useExpenses.ts'
import { useSavings } from '../hooks/useSavings.ts'
import { useDebts } from '../hooks/useDebts.ts'
import { useCategories } from '../hooks/useCategories.ts'
import { useStreaks } from '../hooks/useStreaks.ts'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.3 },
  },
}

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 200, damping: 20 },
  },
}

export function DashboardPage() {
  const { expenses, loading: expLoading, addExpense } = useExpenses()
  const { accounts, getNetWorth, getLatestBalance, loading: savLoading } = useSavings()
  const { debts, loading: debtLoading } = useDebts()
  const { categories } = useCategories()
  const { streak, loading: streakLoading } = useStreaks()

  const now = new Date()
  const monthStart = startOfMonth(now)
  const monthEnd = endOfMonth(now)

  const monthlyExpenses = useMemo(() =>
    expenses
      .filter(e => isWithinInterval(parseISO(e.date), { start: monthStart, end: monthEnd }))
      .reduce((sum, e) => sum + Number(e.amount), 0),
    [expenses, monthStart, monthEnd]
  )

  const totalSavings = getNetWorth()
  const savingsRate = totalSavings > 0 ? Math.round((totalSavings / (totalSavings + monthlyExpenses)) * 100) : 0

  const budgetPct = 65
  const savingsGoalPct = accounts.length > 0
    ? Math.round(accounts.reduce((sum, acc) => {
        const bal = getLatestBalance(acc.id)
        return sum + (acc.goal_amount && bal ? Math.min(100, (bal / Number(acc.goal_amount)) * 100) : 0)
      }, 0) / accounts.length)
    : 0
  const billsPct = debts.length > 0
    ? Math.round((debts.filter(d => d.status === 'paid').length / debts.length) * 100)
    : 0

  const loading = expLoading || savLoading || debtLoading

  return (
    <AppShell>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* Streak */}
        <motion.div variants={sectionVariants}>
          <StreakBadge
            currentDays={streak?.current_days ?? 0}
            longestDays={streak?.longest_days ?? 0}
            loading={streakLoading}
          />
        </motion.div>

        {/* Summary Cards */}
        <motion.div variants={sectionVariants}>
          <SummaryCards
            totalSavings={totalSavings}
            monthlyExpenses={monthlyExpenses}
            monthlyIncome={totalSavings + monthlyExpenses}
            savingsRate={savingsRate}
            loading={loading}
          />
        </motion.div>

        {/* Progress Rings */}
        <motion.div variants={sectionVariants}>
          <ProgressRings
            rings={[
              { label: 'Budget', percentage: budgetPct, color: '#7C3AED' },
              { label: 'Savings Goal', percentage: savingsGoalPct, color: '#10B981' },
              { label: 'Bills Paid', percentage: billsPct, color: '#F59E0B' },
            ]}
            loading={loading}
          />
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <motion.div variants={sectionVariants} className="lg:col-span-2">
            <RecentTransactions expenses={expenses} loading={loading} />
          </motion.div>
          <motion.div variants={sectionVariants}>
            <UpcomingBills debts={debts} loading={loading} />
          </motion.div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <motion.div variants={sectionVariants}>
            <CalendarWidget expenses={expenses} loading={loading} />
          </motion.div>
          <motion.div variants={sectionVariants}>
            <DebtsMiniCard debts={debts} loading={loading} />
          </motion.div>
          <motion.div variants={sectionVariants}>
            <BanksMiniGrid accounts={accounts} getBalance={getLatestBalance} loading={loading} />
          </motion.div>
        </div>
      </motion.div>
    </AppShell>
  )
}
