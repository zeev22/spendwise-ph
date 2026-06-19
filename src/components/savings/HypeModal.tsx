import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Share2, X } from 'lucide-react'
import { Button } from '../ui/Button.tsx'

interface HypeModalProps {
  open: boolean
  onClose: () => void
  amount: number
  totalBalance: number
  hypeVibe: string
}

export function HypeModal({ open, onClose, amount, totalBalance, hypeVibe }: HypeModalProps) {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!open) return

    confetti({
      particleCount: 200,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#7C3AED', '#A78BFA', '#5B21B6', '#EC4899', '#F59E0B'],
    })

    const generateMessage = async () => {
      setLoading(true)
      try {
        const apiKey = import.meta.env.VITE_GEMINI_API_KEY
        if (apiKey) {
          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
            {
              method: 'POST',
              body: JSON.stringify({
                contents: [{
                  parts: [{
                    text: `Generate a 1-2 sentence hype savings message using trending Gen Z, Gen Alpha, TikTok, and Filipino internet slang (Tagalog/English mix). Context: user saved ₱${amount.toLocaleString()}, total balance now ₱${totalBalance.toLocaleString()}. Vibe: ${hypeVibe}. Use relevant emojis. Keep it under 2 sentences. No markdown.`,
                  }],
                }],
              }),
            },
          )
          const data = await res.json()
          const text = data.candidates?.[0]?.content?.parts?.[0]?.text
          if (text) {
            setMessage(text)
            setLoading(false)
            return
          }
        }
      } catch {
        // fall through to fallback
      }

      const fallbacks: Record<string, string[]> = {
        chill: [
          `₱${amount.toLocaleString()} added. Balance: ₱${totalBalance.toLocaleString()}. You're doing great, no rush. ✨`,
          `Chill lang, ₱${amount.toLocaleString()} savings na. Total mo na ₱${totalBalance.toLocaleString()}. 🧘`,
        ],
        unhinged: [
          `BRO ₱${amount.toLocaleString()}?! Your wallet is THRIVING 🤪 Total: ₱${totalBalance.toLocaleString()} LETS GOOO`,
          `SHEESH ₱${amount.toLocaleString()} savings?! ₱${totalBalance.toLocaleString()} total na! W potchi! 💀🔥`,
        ],
        filipino: [
          `₱${amount.toLocaleString()} na ang dagdag! Total mo na ₱${totalBalance.toLocaleString()}. Galing mo! 🇵🇭✨`,
          `Sige pa! ₱${amount.toLocaleString()} savings na. ₱${totalBalance.toLocaleString()} total na! Laban lang! 💪🇵🇭`,
        ],
        wholesome: [
          `₱${amount.toLocaleString()} saved with love! Total: ₱${totalBalance.toLocaleString()}. You're amazing! 🥰`,
          `Every peso counts! ₱${amount.toLocaleString()} added. ₱${totalBalance.toLocaleString()} total now! Keep going! 🌸`,
        ],
      }
      const options = fallbacks[hypeVibe] || fallbacks.unhinged
      setMessage(options[Math.floor(Math.random() * options.length)])
      setLoading(false)
    }

    generateMessage()
  }, [open, amount, totalBalance, hypeVibe])

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'SpendWise PH', text: message })
      } catch { /* cancelled */ }
    } else {
      await navigator.clipboard.writeText(message)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: 100, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 100, opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="relative glass-strong rounded-[28px] border border-sw-border/50 p-8 max-w-sm w-full shadow-sw-lg"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-xl text-sw-muted hover:text-sw-text hover:bg-sw-surface/60 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <X size={18} />
            </button>

            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2, stiffness: 500 }}
                className="text-6xl mb-4"
              >
                🎉
              </motion.div>

              {loading ? (
                <div className="flex justify-center py-4">
                  <div className="w-8 h-8 border-2 border-sw-accent border-t-transparent rounded-full animate-spin" />
                </div>
              ) : (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-lg font-bold text-sw-text font-poppins leading-relaxed mb-6"
                >
                  {message}
                </motion.p>
              )}

              <div className="flex gap-3">
                <Button variant="secondary" className="flex-1" onClick={onClose}>
                  Close
                </Button>
                <Button className="flex-1" onClick={handleShare}>
                  <Share2 size={16} className="mr-1" />
                  Share
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
