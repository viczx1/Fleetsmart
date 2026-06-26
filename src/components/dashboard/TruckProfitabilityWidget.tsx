import { Link } from 'react-router-dom'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { truckProfitability } from '@/data'
import { formatINR } from '@/lib/utils'
import { cn } from '@/lib/utils'

export default function TruckProfitabilityWidget() {
  return (
    <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card h-full flex flex-col animate-card" style={{ animationDelay: '200ms' }}>
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-text-heading">Truck Profitability <span className="text-text-muted font-normal">(Top 5)</span></p>
        <Link to="/fleet" className="text-xs text-brand hover:text-brand-lighter transition-colors">View All</Link>
      </div>

      <div className="space-y-1 flex-1">
        {/* Header row */}
        <div className="grid grid-cols-3 text-[10px] text-text-muted uppercase tracking-wider px-2 pb-1 border-b border-border">
          <span>Truck No.</span>
          <span className="text-right">Profit Today</span>
          <span className="text-right">vs Yesterday</span>
        </div>
        {truckProfitability.map((truck) => (
          <div
            key={truck.rank}
            className="grid grid-cols-3 items-center px-2 py-2 rounded-sm hover:bg-bg-surface2 transition-colors"
          >
            <span className="font-mono text-xs text-text-primary">{truck.registration}</span>
            <span className="text-right text-xs font-semibold text-text-heading tabular-nums">{formatINR(truck.profitToday)}</span>
            <div className={cn('flex items-center justify-end gap-0.5 text-xs font-mono', truck.isPositive ? 'text-success' : 'text-danger')}>
              {truck.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {truck.change.toFixed(1)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
