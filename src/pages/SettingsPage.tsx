import { motion } from 'framer-motion'
import { AppShell } from '../components/layout/AppShell.tsx'
import { ProfileCard } from '../components/settings/ProfileCard.tsx'
import { NotificationSettingsCard } from '../components/settings/NotificationSettings.tsx'
import { HypeVibeSelector } from '../components/settings/HypeVibeSelector.tsx'
import { CategoryManager } from '../components/settings/CategoryManager.tsx'
import { useAuthContext } from '../context/AuthContext.tsx'
import { useCategories } from '../hooks/useCategories.ts'
import { useNotifications } from '../hooks/useNotifications.ts'
import toast from 'react-hot-toast'
import { Settings } from 'lucide-react'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
}

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
}

export function SettingsPage() {
  const { user, profile, refreshProfile } = useAuthContext()
  const { categories, addCategory, deleteCategory } = useCategories()
  const { settings, updateSettings, requestPermission, subscribe } = useNotifications()

  const handleProfileUpdate = async (updates: Record<string, unknown>) => {
    const { supabase } = await import('../lib/supabase')
    const { error } = await supabase.from('profiles').update(updates).eq('id', user?.id)
    if (error) throw error
    await refreshProfile()
  }

  const handleVibeChange = async (vibe: string) => {
    await handleProfileUpdate({ hype_vibe: vibe })
    toast.success('Vibe updated!')
  }

  return (
    <AppShell>
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6 max-w-2xl">
        {/* Header */}
        <motion.div variants={sectionVariants}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sw-accent to-sw-accent-deep flex items-center justify-center shadow-sw-md">
              <Settings size={18} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-sw-text">Settings</h2>
              <p className="text-sm text-sw-muted">Manage your account and preferences</p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={sectionVariants}>
          <ProfileCard profile={profile} onUpdate={handleProfileUpdate} />
        </motion.div>

        <motion.div variants={sectionVariants}>
          <NotificationSettingsCard
            settings={settings}
            onUpdate={updateSettings}
            onRequestPermission={requestPermission}
            onSubscribe={subscribe}
          />
        </motion.div>

        <motion.div variants={sectionVariants}>
          <HypeVibeSelector value={profile?.hype_vibe || 'unhinged'} onChange={handleVibeChange} />
        </motion.div>

        <motion.div variants={sectionVariants}>
          <CategoryManager
            categories={categories}
            onAdd={addCategory}
            onDelete={deleteCategory}
            userId={user?.id ?? ''}
          />
        </motion.div>
      </motion.div>
    </AppShell>
  )
}
