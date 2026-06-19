export interface QuickPreset {
  id: string
  label: string
  emoji: string
  amount: number
  categoryId: string
  merchant: string
}

export const DEFAULT_PRESETS: QuickPreset[] = [
  { id: 'coffee', label: 'Coffee', emoji: '☕', amount: 150, categoryId: 'food', merchant: 'Coffee' },
  { id: 'lunch', label: 'Lunch', emoji: '🍱', amount: 200, categoryId: 'food', merchant: 'Lunch' },
  { id: 'junkfood', label: 'Snack', emoji: '🍟', amount: 75, categoryId: 'food', merchant: 'Snack' },
  { id: 'transport', label: 'Transport', emoji: '🚗', amount: 50, categoryId: 'transport', merchant: 'Transport' },
  { id: 'load', label: 'Load', emoji: '📱', amount: 50, categoryId: 'utilities', merchant: 'Load' },
  { id: 'shopee', label: 'Shopee', emoji: '🛍️', amount: 300, categoryId: 'shopping', merchant: 'Shopee' },
]

// Category name -> ID mapping (resolved at runtime against user's categories)
export const CATEGORY_NAME_MAP: Record<string, string> = {
  food: 'Food & Dining',
  transport: 'Transport',
  utilities: 'Utilities',
  shopping: 'Shopping',
  health: 'Health',
  entertainment: 'Entertainment',
  others: 'Others',
}
