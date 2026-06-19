import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BarChart2, HandCoins, LayoutDashboard, PiggyBank, Receipt } from 'lucide-react'
import { cn } from '../../lib/utils.ts'

const tabs = [
  { to: '/', label: 'Home', icon: LayoutDashboard },
  { to: '/expenses', label: 'Expenses', icon: Receipt },
  { to: '/savings', label: 'Savings', icon: PiggyBank },
  { to: '/debts', label: 'Debts', icon: HandCoins },
  { to: '/reports', label: 'Reports', icon: BarChart2 },
]

export function BottomNav() {
  const location = useLocation()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 glass border-t border-sw-border/50 flex lg:hidden safe-area-bottom pb-[env(safe-area-inset-bottom)]">
      {tabs.map(({ to, label, icon: Icon }) => {
        const isActive = location.pathname === to
        return (
          <Link
            key={to}
            to={to}
            className={cn(
              'flex-1 flex flex-col items-center justify-center py-2 min-h-[56px] transition-colors duration-200 relative',
              isActive ? 'text-sw-accent' : 'text-sw-muted',
            )}
          >
            {isActive && (
              <motion.div
                layoutId="bottomnav-active"
                className="absolute top-1 w-8 h-1 rounded-full bg-sw-accent"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] mt-0.5 font-medium">{label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
