import { Card } from '../ui/Card.tsx'
import { Button } from '../ui/Button.tsx'
import { Input } from '../ui/Input.tsx'
import { formatPHP } from '../../lib/utils.ts'

interface ReceiptPreviewProps {
  merchant: string
  amount: string
  date: string
  onMerchantChange: (v: string) => void
  onAmountChange: (v: string) => void
  onDateChange: (v: string) => void
  onConfirm: () => void
  onRetry: () => void
}

export function ReceiptPreview({
  merchant,
  amount,
  date,
  onMerchantChange,
  onAmountChange,
  onDateChange,
  onConfirm,
  onRetry,
}: ReceiptPreviewProps) {
  return (
    <Card>
      <h3 className="text-sm font-semibold text-sw-text mb-4">Extracted Data</h3>
      <div className="space-y-3">
        <Input label="Merchant" value={merchant} onChange={e => onMerchantChange(e.target.value)} />
        <Input label="Amount (₱)" type="number" value={amount} onChange={e => onAmountChange(e.target.value)} />
        <Input label="Date" type="date" value={date} onChange={e => onDateChange(e.target.value)} />
        {amount && (
          <p className="text-sm text-sw-muted">
            Preview: <span className="font-semibold text-sw-text">{formatPHP(parseFloat(amount) || 0)}</span>
          </p>
        )}
      </div>
      <div className="flex gap-3 mt-4">
        <Button variant="secondary" className="flex-1" onClick={onRetry}>
          Try Again
        </Button>
        <Button className="flex-1" onClick={onConfirm}>
          Use This Data
        </Button>
      </div>
    </Card>
  )
}
