import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Card } from '../ui/Card.tsx'
import { HYPE_VIBE_LABELS } from '../../lib/constants.ts'
import { cn } from '../../lib/utils.ts'

interface HypeVibeSelectorProps {
  value: string
  onChange: (vibe: string) => void
}

export function HypeVibeSelector({ value, onChange }: HypeVibeSelectorProps) {
  return (
    <Card>
      <h3 className="text-sm font-semibold text-sw-text mb-4">Hype Vibe</h3>
      <div className="grid grid-cols-2 gap-3">
        {Object.entries(HYPE_VIBE_LABELS).map(([key, { label, emoji }]) => (
          <motion.button
            key={key}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onChange(key)}
            className={cn(
              'relative p-4 rounded-xl border text-left transition-all min-h-[80px]',
              value === key
                ? 'border-sw-accent bg-sw-accent/10'
                : 'border-sw-border hover:bg-sw-surface',
            )}
          >
            {value === key && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-2 right-2 w-5 h-5 rounded-full bg-sw-accent flex items-center justify-center"
              >
                <Check size={12} className="text-white" />
              </motion.div>
            )}
            <span className="text-2xl">{emoji}</span>
            <p className="text-sm font-medium text-sw-text mt-1">{label}</p>
          </motion.button>
        ))}
      </div>
    </Card>
  )
}
