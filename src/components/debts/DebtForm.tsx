import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Input } from '../ui/Input.tsx'
import { Button } from '../ui/Button.tsx'
import { DEBT_TYPES } from '../../lib/constants.ts'
import { cn } from '../../lib/utils.ts'
import type { Debt, DebtInsert } from '../../lib/database.types'

interface DebtFormProps {
  debt?: Debt | null
  onSubmit: (data: DebtInsert) => Promise<unknown>
  onCancel: () => void
  userId: string
}

export function DebtForm({ debt, onSubmit, onCancel, userId }: DebtFormProps) {
  const [creditorName, setCreditorName] = useState(debt?.creditor_name || '')
  const [debtType, setDebtType] = useState<string>(debt?.debt_type || 'personal')
  const [totalAmount, setTotalAmount] = useState(debt?.total_amount?.toString() || '')
  const [dueDate, setDueDate] = useState(debt?.due_date || '')
  const [isRecurring, setIsRecurring] = useState(debt?.is_recurring || false)
  const [recurringDay, setRecurringDay] = useState(debt?.recurring_day?.toString() || '')
  const [notes, setNotes] = useState(debt?.notes || '')
  const [amountPaid, setAmountPaid] = useState(debt?.amount_paid?.toString() || '')
  const [hasPaidSome, setHasPaidSome] = useState(!!debt?.amount_paid && debt.amount_paid > 0)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!creditorName.trim()) errs.creditorName = 'Creditor name is required'
    if (!totalAmount || parseFloat(totalAmount) <= 0) errs.totalAmount = 'Amount must be greater than 0'
    if (!dueDate) errs.dueDate = 'Due date is required'
    if (isRecurring && (!recurringDay || parseInt(recurringDay) < 1 || parseInt(recurringDay) > 31)) {
      errs.recurringDay = 'Enter a day between 1 and 31'
    }
    if (hasPaidSome && (!amountPaid || parseFloat(amountPaid) < 0)) {
      errs.amountPaid = 'Enter a valid amount'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      const paidAmt = hasPaidSome && amountPaid ? parseFloat(amountPaid) : 0
      const total = parseFloat(totalAmount)
      const status = paidAmt >= total ? 'paid' : paidAmt > 0 ? 'partial' : (debt?.status || 'unpaid')
      await onSubmit({
        user_id: userId,
        creditor_name: creditorName.trim(),
        debt_type: debtType,
        total_amount: total,
        amount_paid: paidAmt,
        due_date: dueDate,
        is_recurring: isRecurring,
        recurring_day: isRecurring ? parseInt(recurringDay) : null,
        notes: notes.trim() || null,
        status,
      })
      toast.success(debt ? 'Debt updated!' : 'Debt added!')
      onCancel()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to save debt')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-sw-muted mb-1.5">Debt Type</label>
        <div className="grid grid-cols-3 gap-2">
          {DEBT_TYPES.map(type => (
            <motion.button
              key={type}
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setDebtType(type)}
              className={cn(
                'py-2 rounded-xl border text-xs font-medium capitalize transition-all min-h-[44px]',
                debtType === type
                  ? 'border-sw-accent bg-sw-accent text-white'
                  : 'border-sw-border text-sw-muted hover:bg-sw-surface',
              )}
            >
              {type.replace('_', ' ')}
            </motion.button>
          ))}
        </div>
      </div>

      <Input label="Creditor Name" value={creditorName} onChange={e => setCreditorName(e.target.value)} error={errors.creditorName} placeholder="e.g. Credit Card Company" />
      <Input label="Total Amount (₱)" type="number" step="0.01" value={totalAmount} onChange={e => setTotalAmount(e.target.value)} error={errors.totalAmount} />
      <Input label="Due Date" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} error={errors.dueDate} />

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setIsRecurring(!isRecurring)}
          className={`w-10 h-6 rounded-full transition-colors duration-200 ${isRecurring ? 'bg-sw-accent' : 'bg-sw-border'}`}
        >
          <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${isRecurring ? 'translate-x-4.5' : 'translate-x-0.5'}`} />
        </button>
        <span className="text-sm text-sw-muted">Recurring monthly</span>
      </div>
      {isRecurring && (
        <Input label="Recurring Day (1-31)" type="number" min="1" max="31" value={recurringDay} onChange={e => setRecurringDay(e.target.value)} error={errors.recurringDay} />
      )}

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setHasPaidSome(!hasPaidSome)}
          className={`w-10 h-6 rounded-full transition-colors duration-200 ${hasPaidSome ? 'bg-sw-accent' : 'bg-sw-border'}`}
        >
          <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${hasPaidSome ? 'translate-x-4.5' : 'translate-x-0.5'}`} />
        </button>
        <span className="text-sm text-sw-muted">Already paid some?</span>
      </div>
      {hasPaidSome && (
        <Input label="Amount Paid (₱)" type="number" step="0.01" value={amountPaid} onChange={e => setAmountPaid(e.target.value)} error={errors.amountPaid} />
      )}

      <div>
        <label className="block text-xs font-medium text-sw-muted mb-1.5">Notes (optional)</label>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border bg-sw-card text-sw-text text-sm border-sw-border focus:border-sw-accent focus:ring-2 focus:ring-sw-accent/20 outline-none placeholder:text-sw-faint min-h-[80px] resize-none"
          placeholder="Optional notes..."
        />
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>Cancel</Button>
        <Button type="submit" className="flex-1" disabled={loading}>
          {loading ? 'Saving...' : debt ? 'Update' : 'Add Debt'}
        </Button>
      </div>
    </form>
  )
}
