import { motion } from 'framer-motion'
import { ChevronUp, PiggyBank, Sparkles } from 'lucide-react'
import { Card } from '../ui/Card.tsx'
import { formatPHP } from '../../lib/utils.ts'

interface SummaryCardsProps {
  totalSavings: number
  monthlyExpenses: number
  monthlyIncome: number
  savingsRate: number
  loading?: boolean
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 200, damping: 20 },
  },
}

export function SummaryCards({ totalSavings, monthlyExpenses, monthlyIncome, savingsRate, loading }: SummaryCardsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-32 rounded-3xl bg-sw-surface/40 animate-pulse" />
        ))}
      </div>
    )
  }

  const cards = [
    {
      label: 'Total Savings',
      value: formatPHP(totalSavings),
      icon: PiggyBank,
      gradient: 'from-emerald-400 to-teal-500',
      bgGlow: 'bg-sw-success/8',
      change: '+12.5%',
      positive: true,
    },
    {
      label: 'Monthly Spent',
      value: formatPHP(monthlyExpenses),
      icon: ChevronUp,
      gradient: 'from-rose-400 to-pink-500',
      bgGlow: 'bg-sw-danger/8',
      change: '-3.2%',
      positive: false,
    },
    {
      label: 'Monthly Income',
      value: formatPHP(monthlyIncome),
      icon: Sparkles,
      gradient: 'from-violet-400 to-purple-500',
      bgGlow: 'bg-sw-accent/8',
      change: '+8.1%',
      positive: true,
    },
    {
      label: 'Savings Rate',
      value: `${savingsRate}%`,
      icon: PiggyBank,
      gradient: 'from-amber-400 to-orange-500',
      bgGlow: 'bg-sw-warning/8',
      change: '+2.4%',
      positive: true,
    },
  ]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 lg:grid-cols-4 gap-4"
    >
      {cards.map((card) => (
        <motion.div key={card.label} variants={cardVariants}>
          <Card hover className="relative overflow-hidden h-full">
            {/* Background glow */}
            <div className={`absolute -top-6 -right-6 w-20 h-20 rounded-full ${card.bgGlow} blur-2xl opacity-60`} />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-sw-sm`}>
                  <card.icon size={18} className="text-white" />
                </div>
                <span className={`text-[11px] font-semibold ${card.positive ? 'text-sw-success' : 'text-sw-danger'}`}>
                  {card.change}
                </span>
              </div>
              <p className="text-xs text-sw-muted mb-1">{card.label}</p>
              <p className="text-xl md:text-2xl font-bold text-sw-text font-poppins tabular-nums">
                {card.value}
              </p>
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  )
}
