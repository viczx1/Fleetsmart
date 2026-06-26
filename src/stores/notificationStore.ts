import { create } from 'zustand'

interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'danger'
  read: boolean
  createdAt: string
}

interface NotificationStore {
  notifications: Notification[]
  unreadCount: number
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  addNotification: (notification: Omit<Notification, 'id' | 'read' | 'createdAt'>) => void
}

export const useNotificationStore = create<NotificationStore>((set) => ({
  notifications: [
    { id: 'n1', title: 'Compliance Alert', message: 'KA01EF9012 fitness expires in 1 day', type: 'danger',  read: false, createdAt: '2025-05-21T09:00:00Z' },
    { id: 'n2', title: 'Invoice Overdue',  message: '5 invoices overdue > 60 days',         type: 'warning', read: false, createdAt: '2025-05-21T08:00:00Z' },
    { id: 'n3', title: 'Fuel Anomaly',     message: 'Potential pilferage on trip T-015',     type: 'warning', read: false, createdAt: '2025-05-21T07:30:00Z' },
    { id: 'n4', title: 'Trip Delayed',     message: 'T-015 delayed by 1h 45m',               type: 'info',    read: false, createdAt: '2025-05-21T07:00:00Z' },
  ],
  unreadCount: 4,
  markAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
      unreadCount: Math.max(0, state.unreadCount - 1),
    })),
  markAllAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    })),
  addNotification: (notification) =>
    set((state) => ({
      notifications: [
        {
          ...notification,
          id: Date.now().toString(),
          read: false,
          createdAt: new Date().toISOString(),
        },
        ...state.notifications,
      ],
      unreadCount: state.unreadCount + 1,
    })),
}))
