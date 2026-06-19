import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase.ts'
import type { BankAccount, BankAccountInsert, BankAccountUpdate, BalanceLog, BalanceLogInsert } from '../lib/database.types'
import { useAuthContext } from '../context/AuthContext.tsx'

export function useSavings() {
  const { user } = useAuthContext()
  const [accounts, setAccounts] = useState<BankAccount[]>([])
  const [balanceLogs, setBalanceLogs] = useState<BalanceLog[]>([])
  const [loading, setLoading] = useState(true)

  const fetchAccounts = useCallback(async () => {
    if (!user) return
    setLoading(true)
    const { data } = await supabase
      .from('bank_accounts')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })
    setAccounts(data ?? [])
    setLoading(false)
  }, [user])

  const fetchBalanceLogs = useCallback(async () => {
    if (!user) return
    const { data } = await supabase
      .from('balance_logs')
      .select('*')
      .eq('user_id', user.id)
      .order('logged_at', { ascending: false })
    setBalanceLogs(data ?? [])
  }, [user])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchAccounts()
    fetchBalanceLogs()
  }, [fetchAccounts, fetchBalanceLogs])

  const addAccount = async (account: BankAccountInsert & { initial_balance?: number | null }) => {
    const { initial_balance, ...accountData } = account
    const { data, error } = await supabase.from('bank_accounts').insert(accountData).select().single()
    if (error) throw error
    setAccounts(prev => [...prev, data])

    // Create initial balance log if provided
    if (initial_balance !== null && initial_balance !== undefined && user) {
      const { data: logData } = await supabase.from('balance_logs').insert({
        account_id: data.id,
        user_id: user.id,
        amount: initial_balance,
        note: 'Initial balance',
        hype_message: null,
      }).select().single()
      if (logData) {
        setBalanceLogs(prev => [logData, ...prev])
      }
    }

    return data
  }

  const updateAccount = async (id: string, updates: BankAccountUpdate) => {
    const { data, error } = await supabase.from('bank_accounts').update(updates).eq('id', id).select().single()
    if (error) throw error
    setAccounts(prev => prev.map(a => a.id === id ? data : a))
    return data
  }

  const deleteAccount = async (id: string) => {
    const { error } = await supabase.from('bank_accounts').delete().eq('id', id)
    if (error) throw error
    setAccounts(prev => prev.filter(a => a.id !== id))
  }

  const addBalanceLog = async (log: BalanceLogInsert) => {
    const { data, error } = await supabase.from('balance_logs').insert(log).select().single()
    if (error) throw error
    setBalanceLogs(prev => [data, ...prev])
    return data
  }

  const getLatestBalance = (accountId: string): number | null => {
    const logs = balanceLogs.filter(l => l.account_id === accountId)
    if (logs.length === 0) return null
    return Number(logs[0].amount)
  }

  const getPreviousBalance = (accountId: string): number | null => {
    const logs = balanceLogs.filter(l => l.account_id === accountId)
    if (logs.length < 2) return null
    return Number(logs[1].amount)
  }

  const getNetWorth = (): number => {
    return accounts.reduce((sum, acc) => {
      const bal = getLatestBalance(acc.id)
      return sum + (bal ?? 0)
    }, 0)
  }

  return { accounts, balanceLogs, loading, fetchAccounts, addAccount, updateAccount, deleteAccount, addBalanceLog, getLatestBalance, getPreviousBalance, getNetWorth }
}
