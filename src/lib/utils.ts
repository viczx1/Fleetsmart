import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { TruckStatus } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Format as Indian currency: 1832100 → "₹18,32,100" */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

/** Short format: 2845320 → "₹28.5L" or "₹2.8Cr" */
export function formatINRShort(amount: number): string {
  if (amount >= 10_000_000) return `₹${(amount / 10_000_000).toFixed(1)}Cr`
  if (amount >= 100_000)    return `₹${(amount / 100_000).toFixed(1)}L`
  if (amount >= 1_000)      return `₹${(amount / 1_000).toFixed(1)}K`
  return `₹${amount}`
}

/** Format a date string to a readable format */
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

/** Format a date + time */
export function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

/** Days until an expiry date, or "Expired" */
export function getDaysUntil(dateStr: string): string {
  const now = new Date()
  const expiry = new Date(dateStr)
  const diffMs = expiry.getTime() - now.getTime()
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))
  if (diffDays < 0) return 'Expired'
  if (diffDays === 0) return 'Today'
  return `${diffDays} days`
}

/** Truck status → display label */
export function getTruckStatusLabel(status: TruckStatus): string {
  const map: Record<TruckStatus, string> = {
    moving:      'Moving',
    stopped:     'Stopped',
    delayed:     'Delayed',
    idle:        'Idle',
    sos:         'SOS',
    maintenance: 'Maintenance',
  }
  return map[status]
}

/** Truck status → Tailwind color class (text) */
export function getTruckStatusColor(status: TruckStatus): string {
  const map: Record<TruckStatus, string> = {
    moving:      'text-status-moving',
    stopped:     'text-status-stopped',
    delayed:     'text-status-delayed',
    idle:        'text-status-idle',
    sos:         'text-status-sos',
    maintenance: 'text-status-maintenance',
  }
  return map[status]
}

/** Truck status → Tailwind bg color class */
export function getTruckStatusBg(status: TruckStatus): string {
  const map: Record<TruckStatus, string> = {
    moving:      'bg-status-moving/10 text-status-moving',
    stopped:     'bg-status-stopped/10 text-status-stopped',
    delayed:     'bg-status-delayed/10 text-status-delayed',
    idle:        'bg-status-idle/10 text-status-idle',
    sos:         'bg-status-sos/10 text-status-sos',
    maintenance: 'bg-status-maintenance/10 text-status-maintenance',
  }
  return map[status]
}

/** Get initials from a name */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
}
