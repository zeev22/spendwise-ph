import { useState } from 'react'
import { Upload } from 'lucide-react'
import { cn } from '../../lib/utils.ts'
import { supabase } from '../../lib/supabase.ts'

interface ReceiptScannerProps {
  userId: string
  onDataExtracted: (data: { merchant: string; amount: string; date: string }) => void
}

export function ReceiptScanner({ userId, onDataExtracted }: ReceiptScannerProps) {
  const [dragging, setDragging] = useState(false)
  const [scanning, setScanning] = useState(false)

  const handleFile = async (file: File) => {
    setScanning(true)
    try {
      // Upload to Supabase Storage
      const path = `${userId}/${Date.now()}.jpg`
      const { error: uploadError } = await supabase.storage.from('receipts').upload(path, file)
      if (uploadError) throw uploadError

      // Try OCR via Google Vision API
      const apiKey = import.meta.env.VITE_GOOGLE_VISION_API_KEY
      if (apiKey) {
        const base64 = await new Promise<string>((resolve) => {
          const reader = new FileReader()
          reader.onload = () => {
            const b64 = (reader.result as string).split(',')[1]
            resolve(b64)
          }
          reader.readAsDataURL(file)
        })

        const res = await fetch(
          `https://vision.googleapis.com/v1/images:annotate?key=${apiKey}`,
          {
            method: 'POST',
            body: JSON.stringify({
              requests: [{ image: { content: base64 }, features: [{ type: 'TEXT_DETECTION' }] }],
            }),
          },
        )
        const data = await res.json()
        const text = data.responses?.[0]?.fullTextAnnotation?.text || ''

        // Parse merchant (first line)
        const lines = text.split('\n').filter((l: string) => l.trim())
        const merchant = lines[0]?.trim() || ''

        // Parse total amount
        const totalRegex = /(?:TOTAL|Total|GRAND\s*TOTAL)[:\s]*[₱]?\s*([\d,]+\.?\d*)/i
        const amountMatch = text.match(totalRegex)
        let amount = ''
        if (amountMatch) {
          amount = amountMatch[1].replace(/,/g, '')
        } else {
          // Find highest ₱ value
          const amounts = text.match(/[₱]\s*([\d,]+\.?\d*)/g)
          if (amounts) {
            const parsed = amounts.map((a: string) => parseFloat(a.replace(/[₱,]/g, '')))
            amount = Math.max(...parsed).toString()
          }
        }

        // Parse date
        const dateRegex = /(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})/
        const dateMatch = text.match(dateRegex)
        let dateStr = new Date().toISOString().split('T')[0]
        if (dateMatch) {
          const d = new Date(dateMatch[1])
          if (!isNaN(d.getTime())) dateStr = d.toISOString().split('T')[0]
        }

        onDataExtracted({ merchant, amount, date: dateStr })
      }
    } catch (err) {
      console.error('OCR failed:', err)
      // Fall back to empty form
    } finally {
      setScanning(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  return (
    <div className="space-y-3">
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          'border-2 border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer',
          dragging ? 'border-sw-accent bg-sw-accent/10' : 'border-sw-border hover:border-sw-accent/50',
        )}
      >
        <input
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          id="receipt-upload"
          onChange={e => {
            const file = e.target.files?.[0]
            if (file) handleFile(file)
          }}
        />
        <label htmlFor="receipt-upload" className="cursor-pointer">
          {scanning ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 border-2 border-sw-accent border-t-transparent rounded-full animate-spin" />
              <p className="text-sm text-sw-muted">Scanning receipt...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <Upload size={24} className="text-sw-muted" />
              <p className="text-sm text-sw-muted">Drop receipt image or click to upload</p>
              <p className="text-xs text-sw-faint">Camera available on mobile</p>
            </div>
          )}
        </label>
      </div>
    </div>
  )
}
