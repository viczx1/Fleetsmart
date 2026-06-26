import { Link } from 'react-router-dom'
import { TrendingUp, TrendingDown, ArrowRight } from 'lucide-react'
import { fuelIntel } from '@/data'
import { formatINR } from '@/lib/utils'
import { cn } from '@/lib/utils'

export default function FuelIntelWidget() {
  return (
    <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card animate-card" style={{ animationDelay: '150ms' }}>
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-text-heading">Fuel Intelligence</p>
        <Link to="/fuel" className="text-xs text-brand hover:text-brand-lighter transition-colors">View →</Link>
      </div>

      <div className="space-y-3">
        {/* Fuel Spend */}
        <div className="flex items-center justify-between p-3 bg-bg-surface2 rounded-sm">
          <div>
            <p className="text-[10px] text-text-muted mb-0.5">Fuel Spend Today</p>
            <p className="font-heading font-bold text-base text-text-heading">{formatINR(fuelIntel.spendToday)}</p>
          </div>
          <div className={cn('flex items-center gap-1 text-xs font-mono', !fuelIntel.spendIsPositive ? 'text-danger' : 'text-success')}>
            {!fuelIntel.spendIsPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            <span>↑ {fuelIntel.spendChange.toFixed(1)}% vs Yesterday</span>
          </div>
        </div>

        {/* Efficiency */}
        <div className="flex items-center justify-between p-3 bg-bg-surface2 rounded-sm">
          <div>
            <p className="text-[10px] text-text-muted mb-0.5">Avg. Efficiency</p>
            <p className="font-heading font-bold text-base text-text-heading">{fuelIntel.avgEfficiency} km/l</p>
          </div>
          <div className={cn('flex items-center gap-1 text-xs font-mono', fuelIntel.efficiencyIsPositive ? 'text-success' : 'text-danger')}>
            <TrendingUp className="w-3 h-3" />
            <span>↑ {fuelIntel.efficiencyChange.toFixed(1)}% vs Yesterday</span>
          </div>
        </div>
      </div>

      <Link
        to="/fuel"
        className="mt-3 w-full flex items-center justify-center gap-1.5 py-2 text-xs text-brand hover:text-brand-lighter hover:bg-brand/5 border border-brand/20 rounded-sm transition-colors"
      >
        View Fuel Command Center <ArrowRight className="w-3 h-3" />
      </Link>
    </div>
  )
}
