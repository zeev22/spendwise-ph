import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase.ts'
import type { Expense, ExpenseInsert, ExpenseUpdate } from '../lib/database.types'
import { useAuthContext } from '../context/AuthContext.tsx'

export function useExpenses() {
  const { user } = useAuthContext()
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [loading, setLoading] = useState(true)

  const fetchExpenses = useCallback(async () => {
    if (!user) return
    setLoading(true)
    const { data } = await supabase
      .from('expenses')
      .select('*')
      .eq('user_id', user.id)
      .order('date', { ascending: false })
      .order('created_at', { ascending: false })
    setExpenses(data ?? [])
    setLoading(false)
  }, [user])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchExpenses()
  }, [fetchExpenses])

  const addExpense = async (expense: ExpenseInsert) => {
    const { data, error } = await supabase.from('expenses').insert(expense).select().single()
    if (error) throw error
    setExpenses(prev => [data, ...prev])
    return data
  }

  const updateExpense = async (id: string, updates: ExpenseUpdate) => {
    const { data, error } = await supabase.from('expenses').update(updates).eq('id', id).select().single()
    if (error) throw error
    setExpenses(prev => prev.map(e => e.id === id ? data : e))
    return data
  }

  const deleteExpense = async (id: string) => {
    const { error } = await supabase.from('expenses').delete().eq('id', id)
    if (error) throw error
    setExpenses(prev => prev.filter(e => e.id !== id))
  }

  return { expenses, loading, fetchExpenses, addExpense, updateExpense, deleteExpense }
}
