import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase.ts'
import type { Debt, DebtInsert, DebtUpdate } from '../lib/database.types'
import { useAuthContext } from '../context/AuthContext.tsx'

export function useDebts() {
  const { user } = useAuthContext()
  const [debts, setDebts] = useState<Debt[]>([])
  const [loading, setLoading] = useState(true)

  const fetchDebts = useCallback(async () => {
    if (!user) return
    setLoading(true)
    const { data } = await supabase
      .from('debts')
      .select('*')
      .eq('user_id', user.id)
      .order('due_date', { ascending: true })
    setDebts(data ?? [])
    setLoading(false)
  }, [user])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchDebts()
  }, [fetchDebts])

  const addDebt = async (debt: DebtInsert) => {
    const { data, error } = await supabase.from('debts').insert(debt).select().single()
    if (error) throw error
    setDebts(prev => [...prev, data].sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime()))
    return data
  }

  const updateDebt = async (id: string, updates: DebtUpdate) => {
    const { data, error } = await supabase.from('debts').update(updates).eq('id', id).select().single()
    if (error) throw error
    setDebts(prev => prev.map(d => d.id === id ? data : d).sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime()))
    return data
  }

  const deleteDebt = async (id: string) => {
    const { error } = await supabase.from('debts').delete().eq('id', id)
    if (error) throw error
    setDebts(prev => prev.filter(d => d.id !== id))
  }

  const markPaid = async (id: string) => {
    const debt = debts.find(d => d.id === id)
    if (!debt) return
    return updateDebt(id, { status: 'paid', amount_paid: debt.total_amount })
  }

  const addPartialPayment = async (id: string, amountPaid: number) => {
    const debt = debts.find(d => d.id === id)
    if (!debt) return
    const newPaid = Number(debt.amount_paid) + amountPaid
    const status = newPaid >= Number(debt.total_amount) ? 'paid' : 'partial'
    return updateDebt(id, { amount_paid: newPaid, status })
  }

  return { debts, loading, fetchDebts, addDebt, updateDebt, deleteDebt, markPaid, addPartialPayment }
}
