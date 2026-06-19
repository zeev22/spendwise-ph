import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase.ts'
import type { NotificationSetting } from '../lib/database.types'
import { useAuthContext } from '../context/AuthContext.tsx'

export function useNotifications() {
  const { user } = useAuthContext()
  const [settings, setSettings] = useState<NotificationSetting | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchSettings = useCallback(async () => {
    if (!user) return
    setLoading(true)
    const { data } = await supabase
      .from('notification_settings')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle()

    if (!data) {
      // No settings row yet — create one with defaults
      const { data: created, error: createError } = await supabase
        .from('notification_settings')
        .insert({ user_id: user.id })
        .select()
        .single()
      if (!createError && created) {
        setSettings(created)
      }
    } else {
      setSettings(data)
    }
    setLoading(false)
  }, [user])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchSettings()
  }, [fetchSettings])

  const updateSettings = useCallback(async (updates: Partial<NotificationSetting>) => {
    if (!user) return
    const { data, error } = await supabase
      .from('notification_settings')
      .update(updates)
      .eq('user_id', user.id)
      .select()
      .single()
    if (error) throw error
    setSettings(data)
    return data
  }, [user])

  const requestPermission = useCallback(async () => {
    if (!('Notification' in window)) return 'denied'
    const permission = await Notification.requestPermission()
    return permission
  }, [])

  const subscribe = useCallback(async () => {
    if (!('serviceWorker' in navigator) || !user) return
    const reg = await navigator.serviceWorker.ready
    const sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: import.meta.env.VITE_VAPID_PUBLIC_KEY,
    })
    await supabase.from('push_subscriptions').insert({
      user_id: user.id,
      endpoint: sub.endpoint,
      p256dh: btoa(String.fromCharCode(...new Uint8Array(sub.getKey('p256dh')!))),
      auth: btoa(String.fromCharCode(...new Uint8Array(sub.getKey('auth')!))),
    })
  }, [user])

  const checkAndNotify = useCallback(async () => {
    if (!settings || !settings.enabled || settings.vacation_mode) return
    if (settings.notify_only_if_no_entry) {
      if (!user) return
      const today = new Date().toISOString().split('T')[0]
      const { count } = await supabase
        .from('expenses')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .eq('date', today)
      if (count && count > 0) return
    }
    const now = new Date()
    const [h, m] = settings.reminder_time.split(':').map(Number)
    const reminderDate = new Date()
    reminderDate.setHours(h, m, 0, 0)
    const diffMin = Math.abs(now.getTime() - reminderDate.getTime()) / 60000
    if (diffMin <= 30 && 'Notification' in window && Notification.permission === 'granted') {
      new Notification('SpendWise PH', { body: 'Huwag kalimutan i-log ang expenses mo ngayon! 💰' })
    }
  }, [settings, user])

  return { settings, loading, fetchSettings, updateSettings, requestPermission, subscribe, checkAndNotify }
}
