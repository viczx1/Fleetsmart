import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UiStore {
  sidebarCollapsed: boolean
  activeBranch: string
  dateFilter: 'today' | 'week' | 'month' | 'custom'
  customDateRange: [Date, Date] | null
  toggleSidebar: () => void
  setSidebarCollapsed: (collapsed: boolean) => void
  setActiveBranch: (branch: string) => void
  setDateFilter: (filter: UiStore['dateFilter']) => void
  setCustomDateRange: (range: [Date, Date] | null) => void
}

export const useUiStore = create<UiStore>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      activeBranch: 'all',
      dateFilter: 'today',
      customDateRange: null,
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarCollapsed: (collapsed) =>
        set({ sidebarCollapsed: collapsed }),
      setActiveBranch: (branch) => set({ activeBranch: branch }),
      setDateFilter: (filter) => set({ dateFilter: filter }),
      setCustomDateRange: (range) => set({ customDateRange: range }),
    }),
    {
      name: 'fleetsmart_ui',
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        activeBranch: state.activeBranch,
        dateFilter: state.dateFilter,
      }),
    }
  )
)
