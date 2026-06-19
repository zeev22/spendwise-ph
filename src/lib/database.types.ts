export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string | null
          avatar_url: string | null
          currency: string
          timezone: string
          hype_vibe: string
          created_at: string
        }
        Insert: {
          id: string
          full_name?: string | null
          avatar_url?: string | null
          currency?: string
          timezone?: string
          hype_vibe?: string
          created_at?: string
        }
        Update: {
          id?: string
          full_name?: string | null
          avatar_url?: string | null
          currency?: string
          timezone?: string
          hype_vibe?: string
          created_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          user_id: string
          name: string
          icon: string
          color: string
          is_default: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          icon?: string
          color?: string
          is_default?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          icon?: string
          color?: string
          is_default?: boolean
          created_at?: string
        }
      }
      expenses: {
        Row: {
          id: string
          user_id: string
          category_id: string | null
          amount: number
          merchant: string
          description: string | null
          date: string
          receipt_url: string | null
          is_recurring: boolean
          recurring_day: number | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          category_id?: string | null
          amount: number
          merchant: string
          description?: string | null
          date?: string
          receipt_url?: string | null
          is_recurring?: boolean
          recurring_day?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          category_id?: string | null
          amount?: number
          merchant?: string
          description?: string | null
          date?: string
          receipt_url?: string | null
          is_recurring?: boolean
          recurring_day?: number | null
          created_at?: string
        }
      }
      bank_accounts: {
        Row: {
          id: string
          user_id: string
          bank_name: string
          account_type: string
          custom_name: string | null
          color: string
          goal_amount: number | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          bank_name: string
          account_type: string
          custom_name?: string | null
          color?: string
          goal_amount?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          bank_name?: string
          account_type?: string
          custom_name?: string | null
          color?: string
          goal_amount?: number | null
          created_at?: string
        }
      }
      balance_logs: {
        Row: {
          id: string
          account_id: string
          user_id: string
          amount: number
          note: string | null
          hype_message: string | null
          logged_at: string
        }
        Insert: {
          id?: string
          account_id: string
          user_id: string
          amount: number
          note?: string | null
          hype_message?: string | null
          logged_at?: string
        }
        Update: {
          id?: string
          account_id?: string
          user_id?: string
          amount?: number
          note?: string | null
          hype_message?: string | null
          logged_at?: string
        }
      }
      budgets: {
        Row: {
          id: string
          user_id: string
          category_id: string
          limit_amount: number
          month: number
          year: number
        }
        Insert: {
          id?: string
          user_id: string
          category_id: string
          limit_amount: number
          month: number
          year: number
        }
        Update: {
          id?: string
          user_id?: string
          category_id?: string
          limit_amount?: number
          month?: number
          year?: number
        }
      }
      debts: {
        Row: {
          id: string
          user_id: string
          creditor_name: string
          debt_type: string
          total_amount: number
          amount_paid: number
          due_date: string
          is_recurring: boolean
          recurring_day: number | null
          notes: string | null
          status: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          creditor_name: string
          debt_type: string
          total_amount: number
          amount_paid?: number
          due_date: string
          is_recurring?: boolean
          recurring_day?: number | null
          notes?: string | null
          status?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          creditor_name?: string
          debt_type?: string
          total_amount?: number
          amount_paid?: number
          due_date?: string
          is_recurring?: boolean
          recurring_day?: number | null
          notes?: string | null
          status?: string
          created_at?: string
        }
      }
      notification_settings: {
        Row: {
          id: string
          user_id: string
          enabled: boolean
          reminder_time: string
          email_enabled: boolean
          push_enabled: boolean
          sms_enabled: boolean
          phone_number: string | null
          vacation_mode: boolean
          snooze_minutes: number
          notify_only_if_no_entry: boolean
        }
        Insert: {
          id?: string
          user_id: string
          enabled?: boolean
          reminder_time?: string
          email_enabled?: boolean
          push_enabled?: boolean
          sms_enabled?: boolean
          phone_number?: string | null
          vacation_mode?: boolean
          snooze_minutes?: number
          notify_only_if_no_entry?: boolean
        }
        Update: {
          id?: string
          user_id?: string
          enabled?: boolean
          reminder_time?: string
          email_enabled?: boolean
          push_enabled?: boolean
          sms_enabled?: boolean
          phone_number?: string | null
          vacation_mode?: boolean
          snooze_minutes?: number
          notify_only_if_no_entry?: boolean
        }
      }
      push_subscriptions: {
        Row: {
          id: string
          user_id: string
          endpoint: string
          p256dh: string
          auth: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          endpoint: string
          p256dh: string
          auth: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          endpoint?: string
          p256dh?: string
          auth?: string
          created_at?: string
        }
      }
      streaks: {
        Row: {
          id: string
          user_id: string
          current_days: number
          longest_days: number
          last_logged_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          current_days?: number
          longest_days?: number
          last_logged_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          current_days?: number
          longest_days?: number
          last_logged_at?: string | null
        }
      }
    }
  }
}

// Convenience type aliases
export type Profile = Database['public']['Tables']['profiles']['Row']
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert']
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update']
export type Category = Database['public']['Tables']['categories']['Row']
export type CategoryInsert = Database['public']['Tables']['categories']['Insert']
export type CategoryUpdate = Database['public']['Tables']['categories']['Update']
export type Expense = Database['public']['Tables']['expenses']['Row']
export type ExpenseInsert = Database['public']['Tables']['expenses']['Insert']
export type ExpenseUpdate = Database['public']['Tables']['expenses']['Update']
export type BankAccount = Database['public']['Tables']['bank_accounts']['Row']
export type BankAccountInsert = Database['public']['Tables']['bank_accounts']['Insert']
export type BankAccountUpdate = Database['public']['Tables']['bank_accounts']['Update']
export type BalanceLog = Database['public']['Tables']['balance_logs']['Row']
export type BalanceLogInsert = Database['public']['Tables']['balance_logs']['Insert']
export type BalanceLogUpdate = Database['public']['Tables']['balance_logs']['Update']
export type Budget = Database['public']['Tables']['budgets']['Row']
export type BudgetInsert = Database['public']['Tables']['budgets']['Insert']
export type BudgetUpdate = Database['public']['Tables']['budgets']['Update']
export type Debt = Database['public']['Tables']['debts']['Row']
export type DebtInsert = Database['public']['Tables']['debts']['Insert']
export type DebtUpdate = Database['public']['Tables']['debts']['Update']
export type NotificationSetting = Database['public']['Tables']['notification_settings']['Row']
export type NotificationSettingInsert = Database['public']['Tables']['notification_settings']['Insert']
export type NotificationSettingUpdate = Database['public']['Tables']['notification_settings']['Update']
export type PushSubscription = Database['public']['Tables']['push_subscriptions']['Row']
export type Streak = Database['public']['Tables']['streaks']['Row']
export type StreakInsert = Database['public']['Tables']['streaks']['Insert']
export type StreakUpdate = Database['public']['Tables']['streaks']['Update']
