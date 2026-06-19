import { useState } from 'react'
import toast from 'react-hot-toast'
import { Input } from '../ui/Input.tsx'
import { Button } from '../ui/Button.tsx'
import type { Expense, ExpenseInsert } from '../../lib/database.types'
import type { Category } from '../../lib/database.types'
type CategoryRow = Category

interface ExpenseFormProps {
  expense?: Expense | null
  categories: CategoryRow[]
  onSubmit: (data: ExpenseInsert) => Promise<unknown>
  onCancel: () => void
}

export function ExpenseForm({ expense, categories, onSubmit, onCancel }: ExpenseFormProps) {
  const [amount, setAmount] = useState(expense?.amount?.toString() || '')
  const [merchant, setMerchant] = useState(expense?.merchant || '')
  const [categoryId, setCategoryId] = useState(expense?.category_id || '')
  const [date, setDate] = useState(expense?.date || new Date().toISOString().split('T')[0])
  const [description, setDescription] = useState(expense?.description || '')
  const [isRecurring, setIsRecurring] = useState(expense?.is_recurring || false)
  const [recurringDay, setRecurringDay] = useState(expense?.recurring_day?.toString() || '')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!amount || parseFloat(amount) <= 0) errs.amount = 'Amount must be greater than 0'
    if (!merchant.trim()) errs.merchant = 'Merchant is required'
    if (!categoryId) errs.category = 'Please select a category'
    if (!date) errs.date = 'Date is required'
    if (isRecurring && (!recurringDay || parseInt(recurringDay) < 1 || parseInt(recurringDay) > 31)) {
      errs.recurringDay = 'Enter a day between 1 and 31'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await onSubmit({
        amount: parseFloat(amount),
        merchant: merchant.trim(),
        category_id: categoryId || null,
        date,
        description: description.trim() || null,
        is_recurring: isRecurring,
        recurring_day: isRecurring ? parseInt(recurringDay) : null,
        user_id: '', // filled by parent
        ...(expense ? {} : {}),
      })
      toast.success(expense ? 'Expense updated!' : 'Expense added!')
      onCancel()
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Amount (₱)"
        type="number"
        step="0.01"
        min="0.01"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        error={errors.amount}
        placeholder="0.00"
      />
      <Input
        label="Merchant"
        value={merchant}
        onChange={e => setMerchant(e.target.value)}
        error={errors.merchant}
        placeholder="e.g. Jollibee"
      />
      <div>
        <label className="block text-xs font-medium text-sw-muted mb-1.5">Category</label>
        <div className="grid grid-cols-2 gap-2">
          {categories.map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryId(cat.id)}
              className={`flex items-center gap-2 p-2.5 rounded-xl border text-sm transition-all min-h-[44px] ${
                categoryId === cat.id
                  ? 'border-sw-accent bg-sw-accent/10'
                  : 'border-sw-border hover:bg-sw-surface'
              }`}
            >
              <span>{cat.icon}</span>
              <span className="text-sw-text truncate text-xs">{cat.name}</span>
            </button>
          ))}
        </div>
        {errors.category && <p className="text-xs text-sw-danger mt-1">{errors.category}</p>}
      </div>
      <Input
        label="Date"
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
        error={errors.date}
      />
      <div>
        <label className="block text-xs font-medium text-sw-muted mb-1.5">Notes</label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border bg-sw-card text-sw-text text-sm border-sw-border focus:border-sw-accent focus:ring-2 focus:ring-sw-accent/20 outline-none placeholder:text-sw-faint min-h-[80px] resize-none"
          placeholder="Optional notes..."
        />
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setIsRecurring(!isRecurring)}
          className={`w-10 h-6 rounded-full transition-colors duration-200 ${
            isRecurring ? 'bg-sw-accent' : 'bg-sw-border'
          }`}
        >
          <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
            isRecurring ? 'translate-x-4.5' : 'translate-x-0.5'
          }`} />
        </button>
        <span className="text-sm text-sw-muted">Recurring monthly</span>
      </div>
      {isRecurring && (
        <Input
          label="Recurring Day (1-31)"
          type="number"
          min="1"
          max="31"
          value={recurringDay}
          onChange={e => setRecurringDay(e.target.value)}
          error={errors.recurringDay}
        />
      )}
      <div className="flex gap-3 pt-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="flex-1" disabled={loading}>
          {loading ? 'Saving...' : expense ? 'Update' : 'Add Expense'}
        </Button>
      </div>
    </form>
  )
}
