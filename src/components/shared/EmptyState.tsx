import type { LucideIcon } from 'lucide-react'
import { PackageOpen } from 'lucide-react'

interface EmptyStateProps {
  icon?: LucideIcon
  title?: string
  description?: string
}

export default function EmptyState({ icon: Icon = PackageOpen, title = 'No data', description = 'Nothing to show here.' }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center gap-2">
      <div className="w-10 h-10 rounded-full bg-bg-surface3 flex items-center justify-center mb-1">
        <Icon className="w-5 h-5 text-text-muted" />
      </div>
      <p className="text-sm font-medium text-text-primary">{title}</p>
      <p className="text-xs text-text-muted max-w-xs">{description}</p>
    </div>
  )
}
