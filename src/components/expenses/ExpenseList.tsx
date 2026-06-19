import { useState, useMemo } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Plus, Search } from 'lucide-react'
import { Button } from '../ui/Button.tsx'
import { Skeleton } from '../ui/Skeleton.tsx'
import { EmptyState } from '../ui/EmptyState.tsx'
import { BottomSheet } from '../ui/BottomSheet.tsx'
import { SlideOver } from '../ui/SlideOver.tsx'
import { FAB } from '../ui/FAB.tsx'
import { ExpenseCard } from './ExpenseCard.tsx'
import { ExpenseForm } from './ExpenseForm.tsx'
import { CategoryFilter } from './CategoryFilter.tsx'
import { ReceiptScanner } from './ReceiptScanner.tsx'
import { ReceiptPreview } from './ReceiptPreview.tsx'
import type { Expense, Category, ExpenseInsert, ExpenseUpdate } from '../../lib/database.types'

interface ExpenseListProps {
  expenses: Expense[]
  categories: Category[]
  userId: string
  loading?: boolean
  onAdd: (data: ExpenseInsert) => Promise<unknown>
  onUpdate: (id: string, data: ExpenseUpdate) => Promise<unknown>
  onDelete: (id: string) => Promise<void>
  externalSearch?: string
}

export function ExpenseList({ expenses, categories, userId, loading, onAdd, onUpdate, onDelete, externalSearch }: ExpenseListProps) {
  const [showForm, setShowForm] = useState(false)
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [showScanner, setShowScanner] = useState(false)
  const [scannedData, setScannedData] = useState<{ merchant: string; amount: string; date: string } | null>(null)
  const perPage = 10

  const activeSearch = externalSearch !== undefined ? externalSearch : search

  const filtered = useMemo(() => {
    let result = expenses
    if (activeCategory) result = result.filter(e => e.category_id === activeCategory)
    if (activeSearch) {
      const q = activeSearch.toLowerCase()
      result = result.filter(e =>
        e.merchant.toLowerCase().includes(q) ||
        (e.description || '').toLowerCase().includes(q),
      )
    }
    return result
  }, [expenses, activeCategory, activeSearch])

  const paginated = filtered.slice(0, page * perPage)
  const hasMore = filtered.length > page * perPage

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense)
    setShowForm(true)
  }

  const handleSubmit = async (data: ExpenseInsert) => {
    if (editingExpense) {
      await onUpdate(editingExpense.id, data)
    } else {
      await onAdd({ ...data, user_id: userId })
    }
    setEditingExpense(null)
  }

  const handleScanData = (data: { merchant: string; amount: string; date: string }) => {
    setScannedData(data)
    setShowScanner(false)
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-20 w-full rounded-2xl" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        {externalSearch === undefined && (
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-sw-muted" />
          <input
            type="text"
            placeholder="Search expenses..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border bg-sw-card text-sw-text text-sm border-sw-border focus:border-sw-accent focus:ring-2 focus:ring-sw-accent/20 outline-none placeholder:text-sw-faint min-h-[44px]"
          />
        </div>
        )}
        <Button
          size="sm"
          variant="secondary"
          onClick={() => { setShowScanner(true); setScannedData(null); }}
        >
          📷 Scan
        </Button>
      </div>

      <CategoryFilter categories={categories} activeId={activeCategory} onSelect={setActiveCategory} />

      {showScanner && (
        <ReceiptScanner userId={userId} onDataExtracted={handleScanData} />
      )}

      {scannedData && (
        <ReceiptPreview
          merchant={scannedData.merchant}
          amount={scannedData.amount}
          date={scannedData.date}
          onMerchantChange={v => setScannedData({ ...scannedData, merchant: v })}
          onAmountChange={v => setScannedData({ ...scannedData, amount: v })}
          onDateChange={v => setScannedData({ ...scannedData, date: v })}
          onConfirm={() => {
            setShowForm(true)
            setScannedData(null)
          }}
          onRetry={() => { setScannedData(null); setShowScanner(true); }}
        />
      )}

      {paginated.length === 0 ? (
        <EmptyState
          icon="🧾"
          title="No expenses found"
          description="Start tracking your spending by adding your first expense."
          action={
            <Button onClick={() => { setEditingExpense(null); setShowForm(true); }}>
              + Add Expense
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {paginated.map(exp => (
              <ExpenseCard
                key={exp.id}
                expense={exp}
                categories={categories}
                onEdit={handleEdit}
                onDelete={onDelete}
              />
            ))}
          </AnimatePresence>
          {hasMore && (
            <div className="text-center pt-2">
              <Button variant="ghost" onClick={() => setPage(p => p + 1)}>
                Load more
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Mobile FAB */}
      <FAB
        onClick={() => { setEditingExpense(null); setShowForm(true); }}
        icon={<Plus size={24} />}
      />

      {/* Mobile BottomSheet */}
      <BottomSheet
        open={showForm}
        onClose={() => { setShowForm(false); setEditingExpense(null); }}
        title={editingExpense ? 'Edit Expense' : 'Add Expense'}
      >
        <ExpenseForm
          expense={editingExpense}
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={() => { setShowForm(false); setEditingExpense(null); }}
        />
      </BottomSheet>

      {/* Desktop SlideOver */}
      <SlideOver
        open={showForm}
        onClose={() => { setShowForm(false); setEditingExpense(null); }}
        title={editingExpense ? 'Edit Expense' : 'Add Expense'}
      >
        <ExpenseForm
          expense={editingExpense}
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={() => { setShowForm(false); setEditingExpense(null); }}
        />
      </SlideOver>
    </div>
  )
}
