export const PH_BANKS = [
  { name: 'BDO', color: '#003087', type: 'savings' },
  { name: 'BPI', color: '#C41E3A', type: 'savings' },
  { name: 'Metrobank', color: '#FFD700', type: 'savings' },
  { name: 'UnionBank', color: '#0066CC', type: 'savings' },
  { name: 'Landbank', color: '#006633', type: 'savings' },
  { name: 'PNB', color: '#8B0000', type: 'savings' },
  { name: 'Security Bank', color: '#CC0000', type: 'savings' },
  { name: 'RCBC', color: '#004080', type: 'savings' },
  { name: 'GCash', color: '#007DC5', type: 'ewallet' },
  { name: 'Maya', color: '#00B140', type: 'ewallet' },
  { name: 'ShopeePay', color: '#EE4D2D', type: 'ewallet' },
  { name: 'Cash', color: '#5BA08A', type: 'cash' },
]

export const DEFAULT_CATEGORIES = [
  { name: 'Food & Dining', icon: '🍔', color: '#D4956A' },
  { name: 'Transport', icon: '🚗', color: '#7BA8D4' },
  { name: 'Utilities', icon: '💡', color: '#9B7FB6' },
  { name: 'Shopping', icon: '🛍️', color: '#C97B7B' },
  { name: 'Health', icon: '💊', color: '#5BA08A' },
  { name: 'Entertainment', icon: '🎮', color: '#D4B96A' },
  { name: 'Others', icon: '💰', color: '#8B7BA0' },
]

export const DEBT_TYPES = ['personal', 'credit_card', 'loan', 'rent', 'utilities', 'other'] as const

export const HYPE_VIBES = ['chill', 'unhinged', 'filipino', 'wholesome'] as const

export const HYPE_VIBE_LABELS: Record<string, { label: string; emoji: string }> = {
  chill: { label: 'Chill', emoji: '😌' },
  unhinged: { label: 'Unhinged', emoji: '🤪' },
  filipino: { label: 'Filipino Mode', emoji: '🇵🇭' },
  wholesome: { label: 'Wholesome', emoji: '🥰' },
}
