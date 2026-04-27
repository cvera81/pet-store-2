import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCartStore = create(persist(
  (set, get) => ({
    items: [],

    add(product) {
      const items = get().items
      const existing = items.find(i => i.id === product.id)
      if (existing) {
        set({ items: items.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i) })
      } else {
        set({ items: [...items, { ...product, qty: 1 }] })
      }
    },

    remove: (id) => set(s => ({ items: s.items.filter(i => i.id !== id) })),
    clear:  ()   => set({ items: [] }),
  }),
  { name: 'petshop_cart' }
))

export const selectCount = s => s.items.reduce((sum, i) => sum + i.qty, 0)
export const selectTotal = s => s.items.reduce((sum, i) => sum + i.price * i.qty, 0)
