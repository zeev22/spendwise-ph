import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, isToday, isYesterday } from 'date-fns'
import { startOfMonth, endOfMonth, setDate } from 'date-fns'

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

export function formatPHP(amount: number): string {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
  }).format(amount)
}

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return format(d, 'MMMM d, yyyy')
}

export function getDateLabel(date: string): string {
  const d = new Date(date)
  if (isToday(d)) return 'Today'
  if (isYesterday(d)) return 'Yesterday'
  return format(d, 'MMMM d, yyyy')
}

export function getDebtStatus(dueDate: string): 'overdue' | 'this_month' | 'upcoming' {
  const d = new Date(dueDate)
  const now = new Date()
  if (d < now) return 'overdue'
  const monthStart = startOfMonth(now)
  const monthEnd = endOfMonth(now)
  if (d >= monthStart && d <= monthEnd) return 'this_month'
  return 'upcoming'
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function getNextRecurringDate(recurringDay: number): Date {
  const now = new Date()
  const currentDay = now.getDate()
  if (recurringDay > currentDay) {
    return setDate(now, recurringDay)
  }
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1)
  const lastDay = new Date(nextMonth.getFullYear(), nextMonth.getMonth() + 1, 0).getDate()
  return setDate(nextMonth, Math.min(recurringDay, lastDay))
}

export function calcSavingsRate(income: number, expenses: number): number {
  if (income <= 0) return 0
  return Math.round(((income - expenses) / income) * 100)
}
