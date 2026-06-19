import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { Input } from '../ui/Input.tsx'
import { Button } from '../ui/Button.tsx'
import { formatPHP } from '../../lib/utils.ts'

interface PartialPaymentModalProps {
  open: boolean
  onClose: () => void
  debtTotal: number
  debtPaid: number
  onSubmit: (amount: number) => Promise<unknown>
}

export function PartialPaymentModal({ open, onClose, debtTotal, debtPaid, onSubmit }: PartialPaymentModalProps) {
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const remaining = debtTotal - debtPaid

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const val = parseFloat(amount)
    if (!val || val <= 0 || val > remaining) {
      toast.error(`Enter an amount between ₱0.01 and ${formatPHP(remaining)}`)
      return
    }
    setLoading(true)
    try {
      await onSubmit(val)
      toast.success('Payment recorded!')
      onClose()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25 }}
            className="relative bg-sw-card rounded-2xl border border-sw-border p-6 max-w-sm w-full shadow-xl"
          >
            <h3 className="text-lg font-semibold text-sw-text mb-4">Partial Payment</h3>
            <div className="mb-4 p-3 rounded-xl bg-sw-surface">
              <div className="flex justify-between text-sm">
                <span className="text-sw-muted">Total</span>
                <span className="font-semibold text-sw-text">{formatPHP(debtTotal)}</span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-sw-muted">Paid</span>
                <span className="font-semibold text-sw-success">{formatPHP(debtPaid)}</span>
              </div>
              <div className="flex justify-between text-sm mt-1 pt-1 border-t border-sw-border">
                <span className="text-sw-muted">Remaining</span>
                <span className="font-bold text-sw-danger">{formatPHP(remaining)}</span>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Payment Amount (₱)"
                type="number"
                step="0.01"
                max={remaining}
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="0.00"
              />
              <div className="flex gap-3">
                <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>Cancel</Button>
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? 'Saving...' : 'Record Payment'}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
