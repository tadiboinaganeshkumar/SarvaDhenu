import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { productMap } from '../data/products'

const CartContext = createContext(null)

const CART_STORAGE_KEY = 'sarvadhenu:cart:v1'
const WISHLIST_STORAGE_KEY = 'sarvadhenu:wishlist:v1'
const MAX_QUANTITY = 20

function readStoredArray(key) {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function normaliseEntries(storedEntries) {
  const merged = new Map()
  storedEntries.forEach((entry) => {
    if (!entry || typeof entry.id !== 'string') return
    if (!productMap[entry.id]) return
    const quantity = Number(entry.quantity ?? entry.qty)
    if (!Number.isFinite(quantity) || quantity < 1) return
    merged.set(entry.id, Math.min(MAX_QUANTITY, Math.floor(quantity)))
  })
  return [...merged.entries()].map(([id, quantity]) => ({ id, quantity }))
}

function normaliseWishlist(storedIds) {
  return [...new Set(storedIds.filter((id) => typeof id === 'string' && productMap[id]))]
}

export function CartProvider({ children }) {
  const [entries, setEntries] = useState(() => normaliseEntries(readStoredArray(CART_STORAGE_KEY)))
  const [wishlist, setWishlist] = useState(() => normaliseWishlist(readStoredArray(WISHLIST_STORAGE_KEY)))
  const [isCartOpen, setCartOpen] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(entries))
    } catch {
      // Storage can be unavailable in private mode — the cart still works in memory.
    }
  }, [entries])

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist))
    } catch {
      // Ignore storage failures.
    }
  }, [wishlist])

  const addItem = useCallback((productId, quantity = 1) => {
    const product = productMap[productId]
    if (!product || !product.inStock) return 0
    const safeQuantity = Math.max(1, Math.min(MAX_QUANTITY, Math.floor(quantity) || 1))
    let nextQuantity = safeQuantity

    setEntries((current) => {
      const existing = current.find((entry) => entry.id === productId)
      if (!existing) {
        nextQuantity = safeQuantity
        return [...current, { id: productId, quantity: safeQuantity }]
      }
      nextQuantity = Math.min(MAX_QUANTITY, existing.quantity + safeQuantity)
      return current.map((entry) =>
        entry.id === productId ? { ...entry, quantity: nextQuantity } : entry,
      )
    })

    return nextQuantity
  }, [])

  const updateQuantity = useCallback((productId, quantity) => {
    const safeQuantity = Math.max(1, Math.min(MAX_QUANTITY, Math.floor(quantity) || 1))
    setEntries((current) =>
      current.map((entry) => (entry.id === productId ? { ...entry, quantity: safeQuantity } : entry)),
    )
  }, [])

  const removeItem = useCallback((productId) => {
    setEntries((current) => current.filter((entry) => entry.id !== productId))
  }, [])

  const clearCart = useCallback(() => setEntries([]), [])

  const toggleWishlist = useCallback((productId) => {
    if (!productMap[productId]) return false
    let added = false
    setWishlist((current) => {
      if (current.includes(productId)) return current.filter((id) => id !== productId)
      added = true
      return [...current, productId]
    })
    return added
  }, [])

  const openCart = useCallback(() => setCartOpen(true), [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  const items = useMemo(
    () =>
      entries
        .map((entry) => {
          const product = productMap[entry.id]
          return product ? { ...product, quantity: entry.quantity } : null
        })
        .filter(Boolean),
    [entries],
  )

  const itemCount = useMemo(() => items.reduce((total, item) => total + item.quantity, 0), [items])

  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.price * item.quantity, 0),
    [items],
  )

  const savings = useMemo(
    () =>
      items.reduce(
        (total, item) => total + Math.max(0, item.originalPrice - item.price) * item.quantity,
        0,
      ),
    [items],
  )

  const quantityById = useMemo(() => {
    const map = {}
    entries.forEach((entry) => {
      map[entry.id] = entry.quantity
    })
    return map
  }, [entries])

  const wishlistSet = useMemo(() => new Set(wishlist), [wishlist])

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      savings,
      quantityById,
      wishlist,
      wishlistSet,
      isCartOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      toggleWishlist,
      openCart,
      closeCart,
    }),
    [
      items,
      itemCount,
      subtotal,
      savings,
      quantityById,
      wishlist,
      wishlistSet,
      isCartOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      toggleWishlist,
      openCart,
      closeCart,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside a CartProvider')
  return context
}
