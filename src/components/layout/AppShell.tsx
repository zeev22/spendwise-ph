import { type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sidebar } from './Sidebar.tsx'
import { BottomNav } from './BottomNav.tsx'
import { TopBar } from './TopBar.tsx'

interface AppShellProps {
  children: ReactNode
}

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 200, damping: 20, staggerChildren: 0.06, delayChildren: 0.15 },
  },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen">
      <Sidebar />
      <div className="lg:ml-[240px] min-h-screen flex flex-col">
        <TopBar />
        <main className="flex-1 px-4 md:px-6 lg:px-8 pb-24 lg:pb-8">
          <AnimatePresence mode="wait">
            <motion.div
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <BottomNav />
    </div>
  )
}
