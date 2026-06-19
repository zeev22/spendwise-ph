import { useState, useMemo } from 'react'
import { AlertTriangle, Calendar, CheckCircle, Clock, Plus } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { AppShell } from '../components/layout/AppShell.tsx'
import { EmptyState } from '../components/ui/EmptyState.tsx'
import { BottomSheet } from '../components/ui/BottomSheet.tsx'
import { SlideOver } from '../components/ui/SlideOver.tsx'
import { Skeleton } from '../components/ui/Skeleton.tsx'
import { Card } from '../components/ui/Card.tsx'
import { formatPHP } from '../lib/utils.ts'
import { DebtCard } from '../components/debts/DebtCard.tsx'
import { DebtForm } from '../components/debts/DebtForm.tsx'
import { DebtFilterBar } from '../components/debts/DebtFilterBar.tsx'
import { DebtChart } from '../components/debts/DebtChart.tsx'
import { RecurringDebtsSection } from '../components/debts/RecurringDebtsSection.tsx'
import { useDebts } from '../hooks/useDebts.ts'
import { useAuthContext } from '../context/AuthContext.tsx'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
}

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
}

export function DebtsPage() {
  const { user } = useAuthContext()
  const { debts, loading, addDebt, updateDebt, deleteDebt, markPaid, addPartialPayment } = useDebts()
  const [showForm, setShowForm] = useState(false)
  const [editingDebt, setEditingDebt] = useState<string | null>(null)
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('due_date_asc')

  const filtered = useMemo(() => {
    let result = [...debts]
    if (filter === 'paid') result = result.filter(d => d.status === 'paid')
    else if (filter !== 'all') {
      result = result.filter(d => {
        const now = new Date()
        const due = new Date(d.due_date)
        if (filter === 'overdue') return due < now && d.status !== 'paid'
        if (filter === 'this_month') return due.getMonth() === now.getMonth() && due.getFullYear() === now.getFullYear() && d.status !== 'paid'
        if (filter === 'upcoming') return due > now && d.status !== 'paid'
        return true
      })
    }
    if (sort === 'due_date_asc') result.sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime())
    else if (sort === 'amount_desc') result.sort((a, b) => Number(b.total_amount) - Number(a.total_amount))
    else if (sort === 'recent') result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    return result
  }, [debts, filter, sort])

  const totalDebt = debts.filter(d => d.status !== 'paid').reduce((s, d) => s + Number(d.total_amount) - Number(d.amount_paid), 0)
  const paidThisMonth = debts.filter(d => {
    const now = new Date()
    const due = new Date(d.due_date)
    return d.status === 'paid' && due.getMonth() === now.getMonth() && due.getFullYear() === now.getFullYear()
  }).reduce((s, d) => s + Number(d.total_amount), 0)
  const dueThisMonth = debts.filter(d => {
    const now = new Date()
    const due = new Date(d.due_date)
    return due.getMonth() === now.getMonth() && due.getFullYear() === now.getFullYear() && d.status !== 'paid'
  }).reduce((s, d) => s + Number(d.total_amount) - Number(d.amount_paid), 0)
  const upcoming = debts.filter(d => new Date(d.due_date) > new Date() && d.status !== 'paid').reduce((s, d) => s + Number(d.total_amount) - Number(d.amount_paid), 0)

  return (
    <AppShell>
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
        {/* Header */}
        <motion.div variants={sectionVariants}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-sw-text">Debts</h2>
              <p className="text-sm text-sw-muted mt-0.5">Track and manage your liabilities</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { setEditingDebt(null); setShowForm(true); }}
              className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-sw-accent to-sw-accent-deep text-white text-sm font-semibold shadow-sw-md"
            >
              <Plus size={16} />
              Add Debt
            </motion.button>
          </div>
        </motion.div>

        {/* Summary Cards */}
        <motion.div variants={sectionVariants}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Debt', value: formatPHP(totalDebt), icon: AlertTriangle, gradient: 'from-rose-400 to-pink-500', bgGlow: 'bg-sw-danger/8' },
              { label: 'Paid This Month', value: formatPHP(paidThisMonth), icon: CheckCircle, gradient: 'from-emerald-400 to-teal-500', bgGlow: 'bg-sw-success/8' },
              { label: 'Due This Month', value: formatPHP(dueThisMonth), icon: Calendar, gradient: 'from-amber-400 to-orange-500', bgGlow: 'bg-sw-warning/8' },
              { label: 'Upcoming', value: formatPHP(upcoming), icon: Clock, gradient: 'from-violet-400 to-purple-500', bgGlow: 'bg-sw-accent/8' },
            ].map(m => (
              <Card key={m.label} hover className="relative overflow-hidden">
                <div className={`absolute -top-4 -right-4 w-14 h-14 rounded-full ${m.bgGlow} blur-2xl`} />
                <div className="relative z-10">
                  <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${m.gradient} flex items-center justify-center mb-3 shadow-sw-sm`}>
                    <m.icon size={16} className="text-white" />
                  </div>
                  <p className="text-xs text-sw-muted mb-1">{m.label}</p>
                  <p className="text-lg font-bold font-poppins tabular-nums text-sw-text">{m.value}</p>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>

        <motion.div variants={sectionVariants}>
          <DebtFilterBar activeFilter={filter} onFilterChange={setFilter} activeSort={sort} onSortChange={setSort} />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          <motion.div variants={sectionVariants} className="lg:col-span-3 space-y-3">
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-3xl" />)
            ) : filtered.length === 0 ? (
              <EmptyState icon="💳" title="No debts found" description="Add a debt to start tracking your payments." />
            ) : (
              <AnimatePresence>
                {filtered.map((debt, i) => (
                  <DebtCard
                    key={debt.id}
                    debt={debt}
                    onMarkPaid={markPaid}
                    onPartialPayment={addPartialPayment}
                    onEdit={(d) => { setEditingDebt(d.id); setShowForm(true); }}
                    onDelete={deleteDebt}
                    index={i}
                  />
                ))}
              </AnimatePresence>
            )}
          </motion.div>
          <motion.div variants={sectionVariants} className="lg:col-span-2 space-y-4">
            <DebtChart debts={debts} loading={loading} />
            <RecurringDebtsSection debts={debts} />
          </motion.div>
        </div>

        {/* Mobile FAB */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => { setEditingDebt(null); setShowForm(true); }}
          className="lg:hidden fixed bottom-20 right-4 w-14 h-14 rounded-2xl bg-gradient-to-r from-sw-accent to-sw-accent-deep text-white shadow-sw-lg flex items-center justify-center z-20"
        >
          <Plus size={24} />
        </motion.button>

        <BottomSheet open={showForm} onClose={() => { setShowForm(false); setEditingDebt(null); }} title={editingDebt ? 'Edit Debt' : 'Add Debt'}>
          <DebtForm
            debt={editingDebt ? debts.find(d => d.id === editingDebt) : null}
            userId={user?.id ?? ''}
            onSubmit={async (data) => {
              if (editingDebt) await updateDebt(editingDebt, data)
              else await addDebt(data)
              setShowForm(false)
              setEditingDebt(null)
            }}
            onCancel={() => { setShowForm(false); setEditingDebt(null); }}
          />
        </BottomSheet>
        <SlideOver open={showForm} onClose={() => { setShowForm(false); setEditingDebt(null); }} title={editingDebt ? 'Edit Debt' : 'Add Debt'}>
          <DebtForm
            debt={editingDebt ? debts.find(d => d.id === editingDebt) : null}
            userId={user?.id ?? ''}
            onSubmit={async (data) => {
              if (editingDebt) await updateDebt(editingDebt, data)
              else await addDebt(data)
              setShowForm(false)
              setEditingDebt(null)
            }}
            onCancel={() => { setShowForm(false); setEditingDebt(null); }}
          />
        </SlideOver>
      </motion.div>
    </AppShell>
  )
}
