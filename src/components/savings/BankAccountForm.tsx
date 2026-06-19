import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Input } from '../ui/Input.tsx'
import { Button } from '../ui/Button.tsx'
import { PH_BANKS } from '../../lib/constants.ts'
import { cn } from '../../lib/utils.ts'
import type { BankAccountInsert } from '../../lib/database.types'

interface BankAccountFormProps {
  onSubmit: (data: BankAccountInsert & { initial_balance?: number | null }) => Promise<unknown>
  onCancel: () => void
  userId: string
}

const COLOR_SWATCHES = ['#9B7FB6', '#5BA08A', '#D4956A', '#7BA8D4', '#C97B7B', '#3D2D52']
const ACCOUNT_TYPES = ['savings', 'checking', 'ewallet', 'cash'] as const

export function BankAccountForm({ onSubmit, onCancel, userId }: BankAccountFormProps) {
  const [bankName, setBankName] = useState('')
  const [accountType, setAccountType] = useState<string>('savings')
  const [customName, setCustomName] = useState('')
  const [color, setColor] = useState(COLOR_SWATCHES[0])
  const [goalAmount, setGoalAmount] = useState('')
  const [initialBalance, setInitialBalance] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!bankName.trim()) errs.bankName = 'Bank name is required'
    if (!accountType) errs.accountType = 'Select an account type'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await onSubmit({
        user_id: userId,
        bank_name: bankName,
        account_type: accountType,
        custom_name: customName.trim() || null,
        color,
        goal_amount: goalAmount ? parseFloat(goalAmount) : null,
        initial_balance: initialBalance ? parseFloat(initialBalance) : null,
      })
      toast.success('Account added!')
      onCancel()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to add account')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-sw-muted mb-1.5">Bank</label>
        <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">
          {PH_BANKS.map(bank => (
            <motion.button
              key={bank.name}
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setBankName(bank.name)}
              className={cn(
                'p-2 rounded-xl border text-xs font-medium transition-all min-h-[44px]',
                bankName === bank.name
                  ? 'border-sw-accent bg-sw-accent/10 text-sw-accent'
                  : 'border-sw-border text-sw-muted hover:bg-sw-surface',
              )}
            >
              {bank.name}
            </motion.button>
          ))}
        </div>
        {errors.bankName && <p className="text-xs text-sw-danger mt-1">{errors.bankName}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium text-sw-muted mb-1.5">Account Type</label>
        <div className="flex gap-2">
          {ACCOUNT_TYPES.map(type => (
            <motion.button
              key={type}
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setAccountType(type)}
              className={cn(
                'flex-1 py-2 rounded-xl border text-xs font-medium capitalize transition-all min-h-[44px]',
                accountType === type
                  ? 'border-sw-accent bg-sw-accent text-white'
                  : 'border-sw-border text-sw-muted hover:bg-sw-surface',
              )}
            >
              {type.replace('_', ' ')}
            </motion.button>
          ))}
        </div>
      </div>

      <Input label="Custom Name (optional)" value={customName} onChange={e => setCustomName(e.target.value)} placeholder="e.g. My Emergency Fund" />

      <div>
        <label className="block text-xs font-medium text-sw-muted mb-1.5">Color</label>
        <div className="flex gap-2">
          {COLOR_SWATCHES.map(c => (
            <motion.button
              key={c}
              type="button"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setColor(c)}
              className={cn(
                'w-8 h-8 rounded-full border-2 transition-all',
                color === c ? 'border-sw-text scale-110' : 'border-transparent',
              )}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      <Input label="Savings Goal (optional)" type="number" value={goalAmount} onChange={e => setGoalAmount(e.target.value)} placeholder="0.00" />

      <Input label="Initial Balance (optional)" type="number" step="0.01" value={initialBalance} onChange={e => setInitialBalance(e.target.value)} placeholder="0.00" />

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>Cancel</Button>
        <Button type="submit" className="flex-1" disabled={loading}>
          {loading ? 'Adding...' : 'Add Account'}
        </Button>
      </div>
    </form>
  )
}
