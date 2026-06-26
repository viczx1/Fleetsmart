import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'

interface SidebarNavItemProps {
  to: string
  icon: LucideIcon
  label: string
  collapsed: boolean
  badge?: number
  end?: boolean
}

export default function SidebarNavItem({ to, icon: Icon, label, collapsed, badge, end }: SidebarNavItemProps) {
  const location = useLocation()

  const isActive = (() => {
    const currentPath = location.pathname + location.search
    if (to.includes('?')) {
      return currentPath === to
    }
    if (end) {
      return location.pathname === to
    }
    const match = location.pathname.startsWith(to)
    if (match && to === '/trips' && location.search.includes('view=dispatch')) {
      return false
    }
    return match
  })()

  return (
    <Link
      to={to}
      className={cn(
        'flex items-center gap-3 px-3 py-2 rounded-sm text-sm transition-all duration-150 relative group border-l-2',
        isActive
          ? 'bg-brand/10 border-brand text-white font-medium'
          : 'text-text-muted hover:text-white hover:bg-white/5 border-transparent'
      )}
      title={collapsed ? label : undefined}
    >
      <Icon className="w-4 h-4 flex-shrink-0" />
      {!collapsed && (
        <span className="flex-1 truncate">{label}</span>
      )}
      {!collapsed && badge !== undefined && badge > 0 && (
        <span className="ml-auto text-xs font-mono bg-danger/20 text-danger px-1.5 py-0.5 rounded-full">
          {badge}
        </span>
      )}
      {collapsed && badge !== undefined && badge > 0 && (
        <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
      )}
      {/* Tooltip on hover when collapsed */}
      {collapsed && (
        <div className="absolute left-full ml-2 px-2 py-1 bg-bg-surface3 text-text-heading text-xs rounded-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-card border border-border">
          {label}
        </div>
      )}
    </Link>
  )
}
