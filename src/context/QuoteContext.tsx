import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { products } from '../data/catalog'

export type QuoteLine = { productId: string; quantity: number }
type QuoteContextValue = {
  lines: QuoteLine[]
  count: number
  add: (productId: string, quantity?: number) => void
  setQuantity: (productId: string, quantity: number) => void
  remove: (productId: string) => void
  clear: () => void
}

const QuoteContext = createContext<QuoteContextValue | null>(null)
const storageKey = 'rara-moments-v2-quote'

function readStoredLines(): QuoteLine[] {
  try {
    const saved = localStorage.getItem(storageKey)
    if (!saved) return []
    const parsed: unknown = JSON.parse(saved)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((line): line is QuoteLine => Boolean(
      line && typeof line.productId === 'string' && products.some((product) => product.id === line.productId && product.active && product.quotationEligible)
      && Number.isFinite(line.quantity) && line.quantity > 0,
    )).map((line) => ({ productId: line.productId, quantity: Math.floor(line.quantity) }))
  } catch {
    return []
  }
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<QuoteLine[]>(readStoredLines)

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(lines))
  }, [lines])

  const value = useMemo<QuoteContextValue>(() => ({
    lines,
    // The header badge represents selected products; quantities stay editable per product.
    count: lines.length,
    add: (productId, quantity = 1) => {
      if (!products.some((product) => product.id === productId && product.active && product.quotationEligible)) return
      setLines((current) => {
      const found = current.find((line) => line.productId === productId)
      if (found) return current.map((line) => line.productId === productId ? { ...line, quantity: line.quantity + quantity } : line)
      return [...current, { productId, quantity: Math.max(1, quantity) }]
      })
    },
    setQuantity: (productId, quantity) => setLines((current) => quantity < 1
      ? current.filter((line) => line.productId !== productId)
      : current.map((line) => line.productId === productId ? { ...line, quantity: Math.floor(quantity) } : line)),
    remove: (productId) => setLines((current) => current.filter((line) => line.productId !== productId)),
    clear: () => setLines([]),
  }), [lines])

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export function useQuote() {
  const value = useContext(QuoteContext)
  if (!value) throw new Error('useQuote must be used inside QuoteProvider')
  return value
}
