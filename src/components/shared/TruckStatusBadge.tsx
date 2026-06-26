import { getTruckStatusBg, getTruckStatusLabel } from '@/lib/utils'
import type { TruckStatus } from '@/types'
import { cn } from '@/lib/utils'

interface TruckStatusBadgeProps {
  status: TruckStatus
  className?: string
}

export default function TruckStatusBadge({ status, className }: TruckStatusBadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium',
      getTruckStatusBg(status),
      className
    )}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {getTruckStatusLabel(status)}
    </span>
  )
}
