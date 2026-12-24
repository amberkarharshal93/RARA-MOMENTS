import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { products } from '../data/catalog'

type WishlistValue = { ids: string[]; count: number; has: (id: string) => boolean; toggle: (id: string) => void }
const WishlistContext = createContext<WishlistValue | null>(null)
const storageKey = 'rara-moments-wishlist'

function readWishlist() {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    if (!Array.isArray(stored)) return []
    return stored.filter((id): id is string => typeof id === 'string' && products.some((product) => product.id === id && product.active))
  } catch { return [] }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(readWishlist)
  useEffect(() => { localStorage.setItem(storageKey, JSON.stringify(ids)) }, [ids])
  const value = useMemo<WishlistValue>(() => ({
    ids,
    count: ids.length,
    has: (id) => ids.includes(id),
    toggle: (id) => {
      if (!products.some((product) => product.id === id && product.active)) return
      setIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
    },
  }), [ids])
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const value = useContext(WishlistContext)
  if (!value) throw new Error('useWishlist must be used inside WishlistProvider')
  return value
}
