import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'
import { Button } from './Button.tsx'

interface ConfirmDialogProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  title?: string
  message?: string
  confirmText?: string
  loading?: boolean
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message = 'This action cannot be undone.',
  confirmText = 'Delete',
  loading = false,
}: ConfirmDialogProps) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative bg-sw-card rounded-2xl border border-sw-border p-6 max-w-sm w-full shadow-xl"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-sw-danger/15 flex items-center justify-center mb-4">
                <AlertTriangle className="text-sw-danger" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-sw-text mb-2">{title}</h3>
              <p className="text-sm text-sw-muted mb-6">{message}</p>
              <div className="flex gap-3 w-full">
                <Button variant="secondary" className="flex-1" onClick={onClose} disabled={loading}>
                  Cancel
                </Button>
                <Button variant="danger" className="flex-1" onClick={onConfirm} disabled={loading}>
                  {loading ? 'Deleting...' : confirmText}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
