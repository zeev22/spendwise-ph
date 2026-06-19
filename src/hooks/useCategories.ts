import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase.ts'
import type { Category, CategoryInsert, CategoryUpdate } from '../lib/database.types'
import { useAuthContext } from '../context/AuthContext.tsx'
import { DEFAULT_CATEGORIES } from '../lib/constants.ts'

export function useCategories() {
  const { user } = useAuthContext()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  const seedDefaults = useCallback(async () => {
    if (!user) return
    const cats = DEFAULT_CATEGORIES.map(c => ({
      user_id: user.id,
      name: c.name,
      icon: c.icon,
      color: c.color,
      is_default: true,
    }))
    const { data } = await supabase.from('categories').insert(cats).select()
    setCategories(data ?? [])
  }, [user])

  const fetchCategories = useCallback(async () => {
    if (!user) return
    setLoading(true)
    const { data } = await supabase
      .from('categories')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })
    if (data && data.length === 0) {
      await seedDefaults()
      setLoading(false)
      return
    }
    setCategories(data ?? [])
    setLoading(false)
  }, [user, seedDefaults])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCategories()
  }, [fetchCategories])

  const addCategory = async (category: CategoryInsert) => {
    const { data, error } = await supabase.from('categories').insert(category).select().single()
    if (error) throw error
    setCategories(prev => [...prev, data])
    return data
  }

  const updateCategory = async (id: string, updates: CategoryUpdate) => {
    const { data, error } = await supabase.from('categories').update(updates).eq('id', id).select().single()
    if (error) throw error
    setCategories(prev => prev.map(c => c.id === id ? data : c))
    return data
  }

  const deleteCategory = async (id: string) => {
    const { error } = await supabase.from('categories').delete().eq('id', id)
    if (error) throw error
    setCategories(prev => prev.filter(c => c.id !== id))
  }

  return { categories, loading, fetchCategories, addCategory, updateCategory, deleteCategory }
}
