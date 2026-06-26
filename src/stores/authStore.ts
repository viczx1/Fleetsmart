import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthUser } from '@/types'

interface AuthStore {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (user: AuthUser) => void
  logout: () => void
}

// Mock user — pre-authenticated for development
const mockUser: AuthUser = {
  id: 'u1',
  name: 'Ravi Sharma',
  email: 'ravi@fleetsmart.in',
  role: 'owner',
  orgName: 'SKT Transports Pvt Ltd',
  avatarInitials: 'RS',
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: mockUser,
      isAuthenticated: true,
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'fleetsmart_auth',
    }
  )
)
