import { create } from 'zustand'
import { supabase } from '../lib/supabase'

export const useAuthStore = create((set) => ({
  user:    null,
  loading: true,

  setUser: (user) => set({ user, loading: false }),

  login: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    set({ user: data.user })
    return data.user
  },

  logout: async () => {
    await supabase.auth.signOut()
    set({ user: null })
  },
}))
