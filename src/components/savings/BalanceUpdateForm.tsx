import { useState } from 'react'
import toast from 'react-hot-toast'
import { Input } from '../ui/Input.tsx'
import { Button } from '../ui/Button.tsx'

interface BalanceUpdateFormProps {
  currentBalance: number | null
  onSubmit: (amount: number, note: string) => Promise<unknown>
  onCancel: () => void
}

export function BalanceUpdateForm({ currentBalance, onSubmit, onCancel }: BalanceUpdateFormProps) {
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!amount || parseFloat(amount) <= 0) return
    setLoading(true)
    try {
      await onSubmit(parseFloat(amount), note)
      toast.success('Balance updated!')
      onCancel()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to update')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {currentBalance !== null && (
        <p className="text-sm text-sw-muted">
          Current: <span className="font-semibold text-sw-text">{new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(currentBalance)}</span>
        </p>
      )}
      <Input label="New Balance (₱)" type="number" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" />
      <div>
        <label className="block text-xs font-medium text-sw-muted mb-1.5">Note (optional)</label>
        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border bg-sw-card text-sw-text text-sm border-sw-border focus:border-sw-accent focus:ring-2 focus:ring-sw-accent/20 outline-none placeholder:text-sw-faint min-h-[80px] resize-none"
          placeholder="e.g. Salary deposit"
        />
      </div>
      <div className="flex gap-3 pt-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>Cancel</Button>
        <Button type="submit" className="flex-1" disabled={loading}>
          {loading ? 'Updating...' : 'Update'}
        </Button>
      </div>
    </form>
  )
}
