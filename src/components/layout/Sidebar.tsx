import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart2, HandCoins, LayoutDashboard, LogOut, PiggyBank, Receipt, Settings, Sparkles } from 'lucide-react'
import { cn } from '../../lib/utils.ts'
import { getInitials } from '../../lib/utils.ts'
import { useAuthContext } from '../../context/AuthContext.tsx'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/expenses', label: 'Expenses', icon: Receipt },
  { to: '/savings', label: 'Savings', icon: PiggyBank },
  { to: '/debts', label: 'Debts', icon: HandCoins },
  { to: '/reports', label: 'Reports', icon: BarChart2 },
  { to: '/settings', label: 'Settings', icon: Settings },
]

const sidebarVariants = {
  hidden: { x: -240, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100, damping: 20, staggerChildren: 0.05, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 20 } },
}

export function Sidebar() {
  const location = useLocation()
  const { profile, signOut } = useAuthContext()

  return (
    <motion.aside
      variants={sidebarVariants}
      initial="hidden"
      animate="visible"
      className="hidden lg:flex flex-col w-[240px] h-screen fixed left-0 top-0 z-30 glass border-r border-sw-border/50"
    >
      {/* Logo */}
      <motion.div variants={itemVariants} className="flex items-center gap-2.5 px-5 pt-6 pb-4">
        <motion.div
          whileHover={{ rotate: 15, scale: 1.1 }}
          className="w-9 h-9 rounded-xl bg-gradient-to-br from-sw-accent to-sw-accent-gradient-end flex items-center justify-center shadow-sw-md"
        >
          <Sparkles size={18} className="text-white" />
        </motion.div>
        <span className="text-lg font-bold gradient-text">SpendWise</span>
      </motion.div>

      {/* Profile */}
      <motion.div variants={itemVariants} className="px-4 pb-4">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-sw-surface/40">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sw-accent-light to-sw-accent flex items-center justify-center text-white text-xs font-bold shadow-sw-sm">
            {profile?.full_name ? getInitials(profile.full_name) : 'U'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-sw-text truncate">{profile?.full_name || 'User'}</p>
            <p className="text-[11px] text-sw-muted">Personal Finance</p>
          </div>
        </div>
      </motion.div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.map(({ to, label, icon: Icon }) => {
          const isActive = location.pathname === to
          return (
            <motion.div key={to} variants={itemVariants} className="relative">
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-sw-accent/15 to-sw-accent/5 border border-sw-accent/20"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </AnimatePresence>
              <Link
                to={to}
                className={cn(
                  'relative flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors duration-200 min-h-[44px]',
                  isActive
                    ? 'text-sw-accent'
                    : 'text-sw-muted hover:text-sw-text hover:bg-sw-surface/40',
                )}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                {label}
              </Link>
            </motion.div>
          )
        })}
      </nav>

      {/* Sign Out */}
      <motion.div variants={itemVariants} className="px-3 pb-6">
        <button
          onClick={signOut}
          className="flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-medium text-sw-muted hover:text-sw-danger hover:bg-sw-danger/5 transition-all duration-200 min-h-[44px] w-full"
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </motion.div>
    </motion.aside>
  )
}
