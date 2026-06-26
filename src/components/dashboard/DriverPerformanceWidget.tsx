import { Link } from 'react-router-dom'
import { Star, ArrowRight } from 'lucide-react'
import { driverPerformance } from '@/data'
import { getInitials } from '@/lib/utils'
import { cn } from '@/lib/utils'

const avatarColors = [
  'bg-white/10 text-white border border-white/10',
  'bg-success/15 text-success border border-success/10',
  'bg-warning/15 text-warning border border-warning/10',
  'bg-info/15 text-info border border-info/10',
  'bg-danger/15 text-danger border border-danger/10',
]

export default function DriverPerformanceWidget() {
  return (
    <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card h-full flex flex-col animate-card" style={{ animationDelay: '400ms' }}>
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-text-heading">Driver Performance <span className="text-text-muted font-normal">(Top 5)</span></p>
        <Link to="/drivers/leaderboard" className="text-xs text-brand hover:text-brand-lighter transition-colors flex items-center gap-1">
          View All <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="space-y-2 flex-1">
        {driverPerformance.map((driver, i) => (
          <div key={driver.id} className="flex items-center gap-3 p-2 rounded-sm hover:bg-bg-surface2 transition-colors">
            {/* Rank + Avatar */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="w-4 text-[10px] font-mono text-text-muted text-center">#{driver.rank}</span>
              <div className={cn('w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold', avatarColors[i % avatarColors.length])}>
                {getInitials(driver.name)}
              </div>
            </div>
            {/* Name */}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-text-heading truncate">{driver.name}</p>
              <div className="flex items-center gap-1">
                <Star className="w-2.5 h-2.5 text-warning fill-warning" />
                <span className="text-[10px] text-text-muted">{driver.rating.toFixed(1)}</span>
              </div>
            </div>
            {/* Trips */}
            <div className="text-right flex-shrink-0">
              <p className="text-xs font-semibold text-text-heading">{driver.trips}</p>
              <p className="text-[10px] text-text-muted">trips</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
