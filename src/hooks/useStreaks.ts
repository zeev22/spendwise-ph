import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase.ts'
import type { Streak } from '../lib/database.types'
import { useAuthContext } from '../context/AuthContext.tsx'

export function useStreaks() {
  const { user } = useAuthContext()
  const [streak, setStreak] = useState<Streak | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchStreak = useCallback(async () => {
    if (!user) return
    setLoading(true)
    const { data } = await supabase.from('streaks').select('*').eq('user_id', user.id).single()
    setStreak(data)
    setLoading(false)
  }, [user])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchStreak()
  }, [fetchStreak])

  const updateStreak = useCallback(async (userId: string) => {
    const { data: current } = await supabase.from('streaks').select('*').eq('user_id', userId).single()
    if (!current) return

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const lastLogged = current.last_logged_at ? new Date(current.last_logged_at) : null
    if (lastLogged) lastLogged.setHours(0, 0, 0, 0)

    let newCurrentDays = current.current_days
    if (!lastLogged) {
      newCurrentDays = 1
    } else {
      const diffDays = Math.round((today.getTime() - lastLogged.getTime()) / (1000 * 60 * 60 * 24))
      if (diffDays === 0) {
        // already logged today, no change
      } else if (diffDays === 1) {
        newCurrentDays = current.current_days + 1
      } else {
        newCurrentDays = 1
      }
    }

    const newLongest = Math.max(current.longest_days, newCurrentDays)
    const { data } = await supabase
      .from('streaks')
      .update({ current_days: newCurrentDays, longest_days: newLongest, last_logged_at: new Date().toISOString().split('T')[0] })
      .eq('user_id', userId)
      .select()
      .single()
    setStreak(data)
  }, [])

  return { streak, loading, fetchStreak, updateStreak }
}
