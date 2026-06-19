import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase.ts'
import type { Budget, BudgetInsert, BudgetUpdate } from '../lib/database.types'
import { useAuthContext } from '../context/AuthContext.tsx'

export function useBudgets() {
  const { user } = useAuthContext()
  const [budgets, setBudgets] = useState<Budget[]>([])
  const [loading, setLoading] = useState(true)

  const fetchBudgets = useCallback(async (month?: number, year?: number) => {
    if (!user) return
    setLoading(true)
    let query = supabase.from('budgets').select('*').eq('user_id', user.id)
    if (month !== undefined) query = query.eq('month', month)
    if (year !== undefined) query = query.eq('year', year)
    const { data } = await query.order('month', { ascending: true })
    setBudgets(data ?? [])
    setLoading(false)
  }, [user])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchBudgets()
  }, [fetchBudgets])

  const addBudget = async (budget: BudgetInsert) => {
    const { data, error } = await supabase.from('budgets').insert(budget).select().single()
    if (error) throw error
    setBudgets(prev => [...prev, data])
    return data
  }

  const updateBudget = async (id: string, updates: BudgetUpdate) => {
    const { data, error } = await supabase.from('budgets').update(updates).eq('id', id).select().single()
    if (error) throw error
    setBudgets(prev => prev.map(b => b.id === id ? data : b))
    return data
  }

  const deleteBudget = async (id: string) => {
    const { error } = await supabase.from('budgets').delete().eq('id', id)
    if (error) throw error
    setBudgets(prev => prev.filter(b => b.id !== id))
  }

  return { budgets, loading, fetchBudgets, addBudget, updateBudget, deleteBudget }
}
