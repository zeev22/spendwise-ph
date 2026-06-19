import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, Minus } from 'lucide-react'
import { Card } from '../ui/Card.tsx'
import { Badge } from '../ui/Badge.tsx'
import { formatPHP } from '../../lib/utils.ts'
import type { BankAccount } from '../../lib/database.types'

interface BankAccountCardProps {
  account: BankAccount
  balance: number | null
  previousBalance: number | null
  onUpdateBalance: () => void
  onEdit: () => void
  onDelete: () => void
  index: number
}

export function BankAccountCard({ account, balance, previousBalance, onUpdateBalance, onEdit, onDelete, index }: BankAccountCardProps) {
  const [expanded, setExpanded] = useState(false)
  const trend = previousBalance !== null && balance !== null
    ? balance > previousBalance ? 'up' : balance < previousBalance ? 'down' : 'flat'
    : 'flat'

  const goalPct = account.goal_amount && balance
    ? Math.min(100, Math.round((balance / Number(account.goal_amount)) * 100))
    : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      layout
    >
      <Card hover className="overflow-hidden">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <motion.div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-bold"
              style={{ backgroundColor: account.color }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              {account.bank_name.slice(0, 2)}
            </motion.div>
            <div>
              <p className="text-sm font-semibold text-sw-text">{account.custom_name || account.bank_name}</p>
              <p className="text-xs text-sw-muted capitalize">{account.account_type}</p>
            </div>
          </div>
          <Badge variant={trend === 'up' ? 'success' : trend === 'down' ? 'danger' : 'default'}>
            {trend === 'up' && <ChevronUp size={12} className="mr-0.5" />}
            {trend === 'down' && <ChevronDown size={12} className="mr-0.5" />}
            {trend === 'flat' && <Minus size={12} className="mr-0.5" />}
            {previousBalance !== null && balance !== null
              ? `${trend === 'up' ? '+' : ''}${formatPHP(balance - previousBalance)}`
              : '—'}
          </Badge>
        </div>

        <div className="flex items-end justify-between mb-2">
          <div>
            <p className="text-xs text-sw-muted mb-0.5">Current Balance</p>
            <p className="text-xl md:text-2xl font-bold text-sw-text font-poppins tabular-nums">
              {balance !== null ? formatPHP(balance) : '—'}
            </p>
          </div>
        </div>

        {goalPct !== null && (
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-sw-muted">Goal: {formatPHP(Number(account.goal_amount))}</span>
              <span className="text-xs font-semibold text-sw-accent">{goalPct}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-sw-border overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${goalPct}%` }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.3 + index * 0.1 }}
                className="h-full rounded-full bg-sw-accent"
              />
            </div>
          </div>
        )}

        <motion.button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 mt-3 text-xs text-sw-muted hover:text-sw-accent transition-colors min-h-[44px]"
          whileHover={{ x: 3 }}
          whileTap={{ scale: 0.97 }}
        >
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          {expanded ? 'Less' : 'More'}
        </motion.button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="flex gap-2 mt-3 pt-3 border-t border-sw-border">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onUpdateBalance}
                  className="flex-1 py-2 px-3 rounded-xl bg-sw-accent text-white text-xs font-semibold min-h-[44px]"
                >
                  Update Balance
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onEdit}
                  className="py-2 px-3 rounded-xl border border-sw-border text-sw-muted text-xs font-semibold min-h-[44px]"
                >
                  Edit
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onDelete}
                  className="py-2 px-3 rounded-xl border border-sw-danger/30 text-sw-danger text-xs font-semibold min-h-[44px]"
                >
                  Delete
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  )
}
