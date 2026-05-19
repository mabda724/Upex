import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { User } from "@/types"

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  updateUser: (user: Partial<User>) => void
}

const mockUser: User = {
  id: "1",
  name: "أحمد محمد",
  email: "ahmed@upex.com",
  avatar: "/avatars/default.png",
  role: "student",
  bio: "طالب في منصة يوبكس",
  createdAt: new Date().toISOString(),
}

export const useAuth = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      login: async (email, password) => {
        set({ isLoading: true })
        await new Promise((r) => setTimeout(r, 800))
        set({ user: { ...mockUser, email }, isAuthenticated: true, isLoading: false })
      },
      logout: () => {
        set({ user: null, isAuthenticated: false })
      },
      updateUser: (updates) => {
        set((state) => ({ user: state.user ? { ...state.user, ...updates } : null }))
      },
    }),
    { name: "upex-auth", partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }) }
  )
)
