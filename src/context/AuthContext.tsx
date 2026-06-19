import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react'
import { supabase } from '../lib/supabase'
import type { Profile } from '../lib/database.types'
import { DEFAULT_CATEGORIES } from '../lib/constants'

interface AuthContextType {
  user: { id: string; email?: string } | null
  profile: Profile | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, fullName: string) => Promise<void>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<{ id: string; email?: string } | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchProfile = useCallback(async (userId: string) => {
    const { data } = await supabase.from('profiles').select('*').eq('id', userId).single()
    setProfile(data)
  }, [])

  const refreshProfile = useCallback(async () => {
    if (user) await fetchProfile(user.id)
  }, [user, fetchProfile])

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser({ id: session.user.id, email: session.user.email })
        fetchProfile(session.user.id)
      }
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        setUser({ id: session.user.email ? { id: session.user.id, email: session.user.email } : { id: session.user.id } })
        await fetchProfile(session.user.id)
      } else {
        setUser(null)
        setProfile(null)
      }
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [fetchProfile])

  const signIn = useCallback(async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
  }, [])

  const signUp = useCallback(async (email: string, password: string, fullName: string) => {
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) throw error
    if (!data.user) throw new Error('Sign up failed')

    // Create profile
    await supabase.from('profiles').insert({
      id: data.user.id,
      full_name: fullName,
      currency: 'PHP',
      timezone: 'Asia/Manila',
      hype_vibe: 'unhinged',
    })

    // Create default categories
    const cats = DEFAULT_CATEGORIES.map(c => ({
      user_id: data.user!.id,
      name: c.name,
      icon: c.icon,
      color: c.color,
      is_default: true,
    }))
    await supabase.from('categories').insert(cats)

    // Create notification settings
    await supabase.from('notification_settings').insert({
      user_id: data.user.id,
      enabled: true,
      reminder_time: '21:00',
      email_enabled: true,
      push_enabled: true,
      sms_enabled: false,
      vacation_mode: false,
      snooze_minutes: 60,
      notify_only_if_no_entry: true,
    })

    // Create streak row
    await supabase.from('streaks').insert({
      user_id: data.user.id,
      current_days: 0,
      longest_days: 0,
    })
  }, [])

  const signOut = useCallback(async () => {
    await supabase.auth.signOut()
    setUser(null)
    setProfile(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, profile, loading, signIn, signUp, signOut, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuthContext() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider')
  return ctx
}
