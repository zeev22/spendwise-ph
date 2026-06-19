import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronUp, Plus, Target, Wallet } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell.tsx'
import { Button } from '../components/ui/Button.tsx'
import { Card } from '../components/ui/Card.tsx'
import { EmptyState } from '../components/ui/EmptyState.tsx'
import { Skeleton } from '../components/ui/Skeleton.tsx'
import { BankAccountCard } from '../components/savings/BankAccountCard.tsx'
import { BankAccountForm } from '../components/savings/BankAccountForm.tsx'
import { BalanceUpdateForm } from '../components/savings/BalanceUpdateForm.tsx'
import { HypeModal } from '../components/savings/HypeModal.tsx'
import { BottomSheet } from '../components/ui/BottomSheet.tsx'
import { SlideOver } from '../components/ui/SlideOver.tsx'
import { useSavings } from '../hooks/useSavings.ts'
import { useAuthContext } from '../context/AuthContext.tsx'
import { formatPHP } from '../lib/utils.ts'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
}

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
}

export function SavingsPage() {
  const { user, profile } = useAuthContext()
  const { accounts, loading, addAccount, deleteAccount, addBalanceLog, getLatestBalance, getPreviousBalance, getNetWorth } = useSavings()
  const [showAddAccount, setShowAddAccount] = useState(false)
  const [updatingAccount, setUpdatingAccount] = useState<string | null>(null)
  const [hypeData, setHypeData] = useState<{ amount: number; total: number } | null>(null)

  const handleBalanceUpdate = async (accountId: string, amount: number, note: string) => {
    if (!user) return
    await addBalanceLog({
      account_id: accountId,
      user_id: user.id,
      amount,
      note: note || null,
      hype_message: null,
    })
    setHypeData({ amount, total: getNetWorth() })
  }

  const netWorth = getNetWorth()
  const totalGoal = accounts.reduce((sum, acc) => sum + Number(acc.goal_amount || 0), 0)

  return (
    <AppShell>
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
        {/* Header */}
        <motion.div variants={sectionVariants}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-sw-text">Savings</h2>
              <p className="text-sm text-sw-muted mt-0.5">Grow your wealth, one account at a time</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowAddAccount(true)}
              className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-sw-accent to-sw-accent-deep text-white text-sm font-semibold shadow-sw-md"
            >
              <Plus size={16} />
              Add Account
            </motion.button>
          </div>
        </motion.div>

        {/* Net Worth Hero */}
        <motion.div variants={sectionVariants}>
          <Card className="relative overflow-hidden bg-gradient-to-br from-sw-accent/8 via-sw-accent-light/5 to-sw-accent-gradient-end/8 border-sw-accent/15">
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-sw-accent/10 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-sw-accent-gradient-end/10 blur-2xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Wallet size={16} className="text-sw-accent" />
                <span className="text-xs font-semibold text-sw-accent uppercase tracking-wider">Net Worth</span>
              </div>
              <p className="text-3xl md:text-4xl font-bold text-sw-text font-poppins tabular-nums">
                {loading ? '—' : formatPHP(netWorth)}
              </p>
              <p className="text-xs text-sw-muted mt-1">Across {accounts.length} account{accounts.length !== 1 ? 's' : ''}</p>
            </div>
          </Card>
        </motion.div>

        {/* Quick Stats */}
        <motion.div variants={sectionVariants}>
          <div className="grid grid-cols-2 gap-4">
            <Card hover className="relative overflow-hidden">
              <div className="absolute -top-4 -right-4 w-14 h-14 rounded-full bg-sw-success/8 blur-2xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <ChevronUp size={14} className="text-sw-success" />
                  <span className="text-[11px] text-sw-muted font-medium">Total Saved</span>
                </div>
                <p className="text-xl font-bold text-sw-text font-poppins tabular-nums">{formatPHP(netWorth)}</p>
              </div>
            </Card>
            <Card hover className="relative overflow-hidden">
              <div className="absolute -top-4 -right-4 w-14 h-14 rounded-full bg-sw-warning/8 blur-2xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <Target size={14} className="text-sw-warning" />
                  <span className="text-[11px] text-sw-muted font-medium">Total Goals</span>
                </div>
                <p className="text-xl font-bold text-sw-text font-poppins tabular-nums">{formatPHP(totalGoal)}</p>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Account Cards */}
        <motion.div variants={sectionVariants}>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Array.from({ length: 2 }).map((_, i) => (
                <Skeleton key={i} className="h-44 rounded-3xl" />
              ))}
            </div>
          ) : accounts.length === 0 ? (
            <EmptyState
              icon="🏦"
              title="No bank accounts yet"
              description="Add your first bank account, e-wallet, or cash to start tracking your savings."
              action={<Button onClick={() => setShowAddAccount(true)}>+ Add Account</Button>}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {accounts.map((acc, i) => (
                <BankAccountCard
                  key={acc.id}
                  account={acc}
                  balance={getLatestBalance(acc.id)}
                  previousBalance={getPreviousBalance(acc.id)}
                  onUpdateBalance={() => setUpdatingAccount(acc.id)}
                  onEdit={() => {}}
                  onDelete={() => deleteAccount(acc.id)}
                  index={i}
                />
              ))}
            </div>
          )}
        </motion.div>

        {/* FAB for mobile */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddAccount(true)}
          className="md:hidden fixed bottom-20 right-4 w-14 h-14 rounded-2xl bg-gradient-to-r from-sw-accent to-sw-accent-deep text-white shadow-sw-lg flex items-center justify-center z-20"
        >
          <Plus size={24} />
        </motion.button>

        {/* Add Account */}
        <BottomSheet open={showAddAccount} onClose={() => setShowAddAccount(false)} title="Add Account">
          <BankAccountForm
            userId={user?.id ?? ''}
            onSubmit={async (data) => { await addAccount(data); setShowAddAccount(false); }}
            onCancel={() => setShowAddAccount(false)}
          />
        </BottomSheet>
        <SlideOver open={showAddAccount} onClose={() => setShowAddAccount(false)} title="Add Account">
          <BankAccountForm
            userId={user?.id ?? ''}
            onSubmit={async (data) => { await addAccount(data); setShowAddAccount(false); }}
            onCancel={() => setShowAddAccount(false)}
          />
        </SlideOver>

        {/* Update Balance */}
        <BottomSheet open={!!updatingAccount} onClose={() => setUpdatingAccount(null)} title="Update Balance">
          {updatingAccount && (
            <BalanceUpdateForm
              currentBalance={getLatestBalance(updatingAccount)}
              onSubmit={async (amount, note) => {
                await handleBalanceUpdate(updatingAccount, amount, note)
                setUpdatingAccount(null)
              }}
              onCancel={() => setUpdatingAccount(null)}
            />
          )}
        </BottomSheet>
        <SlideOver open={!!updatingAccount} onClose={() => setUpdatingAccount(null)} title="Update Balance">
          {updatingAccount && (
            <BalanceUpdateForm
              currentBalance={getLatestBalance(updatingAccount)}
              onSubmit={async (amount, note) => {
                await handleBalanceUpdate(updatingAccount, amount, note)
                setUpdatingAccount(null)
              }}
              onCancel={() => setUpdatingAccount(null)}
            />
          )}
        </SlideOver>

        {/* Hype Modal */}
        <HypeModal
          open={!!hypeData}
          onClose={() => setHypeData(null)}
          amount={hypeData?.amount ?? 0}
          totalBalance={hypeData?.total ?? 0}
          hypeVibe={profile?.hype_vibe || 'unhinged'}
        />
      </motion.div>
    </AppShell>
  )
}
