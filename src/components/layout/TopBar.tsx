import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle, Bell, CheckCircle, ChevronDown, Info, LogOut, Search, Settings, X } from 'lucide-react'
import { ThemeToggle } from '../ui/ThemeToggle.tsx'
import { useAuthContext } from '../../context/AuthContext.tsx'
import { useSearch } from '../../hooks/useSearch.ts'
import { getInitials } from '../../lib/utils.ts'
import { Link } from 'react-router-dom'

export function TopBar() {
  const { profile, signOut } = useAuthContext()
  const { query, setQuery } = useSearch()
  const [showProfile, setShowProfile] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const firstName = profile?.full_name?.split(' ')[0] || 'there'
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
      className="flex items-center justify-between px-4 md:px-6 lg:px-8 py-4 flex-shrink-0 gap-3"
    >
      {/* Greeting */}
      <div className="hidden lg:block flex-shrink-0">
        <h1 className="text-xl md:text-2xl font-bold text-sw-text tracking-tight">
          Hello, <span className="gradient-text">{firstName}</span>! 👋
        </h1>
        <p className="text-xs md:text-sm text-sw-muted mt-0.5">
          Here's your financial overview
        </p>
      </div>

      {/* Search + Actions */}
      <div className="flex items-center gap-2 md:gap-3 w-full md:w-auto">
        {/* Search */}
        <div className="relative flex-1 md:w-64 lg:w-72">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sw-muted pointer-events-none" />
          <input
            type="text"
            placeholder="Search expenses..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && query.trim() && location.pathname !== '/expenses') navigate('/expenses') }}
            className="w-full pl-10 pr-8 py-2.5 rounded-2xl border bg-sw-card/80 backdrop-blur-sm text-sm text-sw-text border-sw-border focus:border-sw-accent focus:ring-2 focus:ring-sw-accent/10 outline-none placeholder:text-sw-faint shadow-sw-sm"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sw-muted hover:text-sw-text p-0.5"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false) }}
            className="p-2.5 rounded-2xl text-sw-muted hover:text-sw-text glass border border-sw-border hover:border-sw-border-strong transition-all duration-200 shadow-sm flex items-center justify-center relative"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-sw-danger rounded-full" />
          </motion.button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="absolute right-0 top-full mt-2 w-80 glass-strong border border-sw-border rounded-2xl shadow-sw-lg overflow-hidden z-50"
              >
                <div className="p-4 border-b border-sw-border/50">
                  <h3 className="text-sm font-semibold text-sw-text">Notifications</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  <NotificationItem icon={CheckCircle} iconColor="text-sw-success" title="Streak achieved!" message="You've logged expenses for 3 days in a row. Keep it up! 🔥" time="Just now" />
                  <NotificationItem icon={AlertCircle} iconColor="text-sw-warning" title="Budget reminder" message="You've used 65% of this month's budget." time="2h ago" />
                  <NotificationItem icon={Info} iconColor="text-sw-info" title="Welcome to SpendWise" message="Start tracking your daily expenses with Quick Add!" time="1d ago" />
                </div>
                <div className="p-3 border-t border-sw-border/50">
                  <button onClick={() => setShowNotifications(false)} className="w-full text-center text-xs text-sw-muted hover:text-sw-text font-medium py-1">
                    Mark all as read
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Theme */}
        <div className="hidden md:flex">
          <ThemeToggle />
        </div>

        {/* Profile */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => { setShowProfile(!showProfile); setShowNotifications(false) }}
            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-2xl glass border border-sw-border hover:border-sw-border-strong transition-all duration-200 shadow-sm min-h-[44px]"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sw-accent to-sw-accent-gradient-end flex items-center justify-center text-white text-xs font-bold">
              {profile?.full_name ? getInitials(profile.full_name) : 'U'}
            </div>
            <span className="hidden md:block text-sm font-medium text-sw-text max-w-[100px] truncate">
              {profile?.full_name || 'User'}
            </span>
            <ChevronDown size={14} className="hidden md:block text-sw-muted" />
          </motion.button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="absolute right-0 top-full mt-2 w-48 glass-strong border border-sw-border rounded-2xl shadow-sw-lg overflow-hidden z-50"
              >
                <Link to="/settings" onClick={() => setShowProfile(false)}>
                  <DropdownItem icon={Settings} label="Settings" />
                </Link>
                <DropdownItem icon={LogOut} label="Sign Out" onClick={() => { signOut(); setShowProfile(false); }} danger />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  )
}

function NotificationItem({ icon: Icon, iconColor, title, message, time }: { icon: typeof Bell; iconColor: string; title: string; message: string; time: string }) {
  return (
    <div className="flex gap-3 p-4 hover:bg-sw-surface/40 transition-colors cursor-pointer border-b border-sw-border/30 last:border-0">
      <div className={`w-8 h-8 rounded-xl bg-sw-surface/60 flex items-center justify-center flex-shrink-0 ${iconColor}`}>
        <Icon size={14} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-sw-text">{title}</p>
        <p className="text-xs text-sw-muted mt-0.5 line-clamp-2">{message}</p>
        <p className="text-[10px] text-sw-faint mt-1">{time}</p>
      </div>
    </div>
  )
}

function DropdownItem({ icon: Icon, label, onClick, danger }: { icon: typeof Settings; label: string; onClick?: () => void; danger?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2.5 w-full px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
        danger ? 'text-sw-danger hover:bg-sw-danger/5' : 'text-sw-text hover:bg-sw-surface/60'
      }`}
    >
      <Icon size={16} />
      {label}
    </button>
  )
}
