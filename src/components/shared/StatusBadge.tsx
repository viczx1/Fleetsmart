import { cn } from '@/lib/utils'
import type { TruckStatus } from '@/types'
import { getTruckStatusLabel } from '@/lib/utils'

interface StatusBadgeProps {
  status: TruckStatus | string
  className?: string
}

const statusStyles: Record<string, string> = {
  moving:      'bg-status-moving/10 text-status-moving',
  stopped:     'bg-status-stopped/10 text-status-stopped',
  delayed:     'bg-status-delayed/10 text-status-delayed',
  idle:        'bg-status-idle/10 text-status-idle',
  sos:         'bg-status-sos/10 text-status-sos',
  maintenance: 'bg-status-maintenance/10 text-status-maintenance',
  // Trip statuses
  in_transit:  'bg-info/10 text-info',
  delivered:   'bg-success/10 text-success',
  planned:     'bg-brand/10 text-brand',
  cancelled:   'bg-status-idle/10 text-status-idle',
  assigned:    'bg-warning/10 text-warning',
  dispatched:  'bg-info/10 text-info',
  closed:      'bg-status-idle/10 text-status-idle',
  // Compliance
  critical:    'bg-danger/10 text-danger',
  warning:     'bg-warning/10 text-warning',
  info:        'bg-info/10 text-info',
  // Invoice
  draft:       'bg-status-idle/10 text-status-idle',
  pending:     'bg-warning/10 text-warning',
  paid:        'bg-success/10 text-success',
  overdue:     'bg-danger/10 text-danger',
  disputed:    'bg-status-sos/10 text-status-sos',
}

const statusLabels: Record<string, string> = {
  in_transit:  'In Transit',
  delivered:   'Delivered',
  planned:     'Planned',
  cancelled:   'Cancelled',
  assigned:    'Assigned',
  dispatched:  'Dispatched',
  closed:      'Closed',
  critical:    'Critical',
  warning:     'Warning',
  info:        'Info',
  draft:       'Draft',
  pending:     'Pending',
  paid:        'Paid',
  overdue:     'Overdue',
  disputed:    'Disputed',
}

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  const style = statusStyles[status] ?? 'bg-bg-surface3 text-text-muted'
  const label = statusLabels[status] ?? getTruckStatusLabel(status as TruckStatus)
  return (
    <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium', style, className)}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      {label}
    </span>
  )
}
