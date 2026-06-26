import { Link } from 'react-router-dom'
import { ChevronRight, ShieldAlert, FileWarning, Fuel, AlertCircle } from 'lucide-react'
import { dashboardAlerts } from '@/data'
import { cn } from '@/lib/utils'
import EmptyState from '@/components/shared/EmptyState'

const alertIcons: Record<string, React.ElementType> = {
  compliance: ShieldAlert,
  finance:    FileWarning,
  fuel:       Fuel,
  trip:       AlertCircle,
}

const severityBorder: Record<string, string> = {
  danger:  'border-l-danger',
  warning: 'border-l-warning',
  info:    'border-l-info',
}

const severityBg: Record<string, string> = {
  danger:  'bg-danger/5',
  warning: 'bg-warning/5',
  info:    'bg-info/5',
}

const severityIcon: Record<string, string> = {
  danger:  'text-danger',
  warning: 'text-warning',
  info:    'text-info',
}

export default function AlertsWidget() {
  return (
    <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card h-full flex flex-col animate-card" style={{ animationDelay: '100ms' }}>
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-text-heading">Alerts & Notifications</p>
        <Link to="/compliance/alerts" className="text-xs text-brand hover:text-brand-lighter transition-colors">View All</Link>
      </div>

      {dashboardAlerts.length === 0 ? (
        <EmptyState title="All clear" description="No active alerts at this time." />
      ) : (
        <div className="space-y-2 flex-1">
          {dashboardAlerts.map((alert) => {
            const Icon = alertIcons[alert.type] ?? AlertCircle
            return (
              <Link
                key={alert.id}
                to="/compliance/alerts"
                className={cn(
                  'flex items-center gap-3 p-3 rounded-sm border-l-2 transition-colors hover:opacity-90',
                  severityBorder[alert.severity],
                  severityBg[alert.severity]
                )}
              >
                <Icon className={cn('w-4 h-4 flex-shrink-0', severityIcon[alert.severity])} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-text-heading truncate">{alert.title}</p>
                  <p className="text-[10px] text-text-muted truncate">{alert.subtitle}</p>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-text-muted flex-shrink-0" />
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
