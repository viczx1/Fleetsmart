import { TrendingUp, TrendingDown, MoreVertical } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { cn, formatINR, formatINRShort } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'

interface KpiCardProps {
  title: string
  value: number
  change: number
  isPositive: boolean
  icon: LucideIcon
  iconBg: string
  iconColor: string
  format: 'currency' | 'number' | 'percent'
  sparklineData?: number[]
  delay?: number
}

export default function KpiCard({
  title, value, change, isPositive, icon: Icon,
  iconBg, iconColor, format, sparklineData = [], delay = 0,
}: KpiCardProps) {
  const displayValue =
    format === 'currency' ? formatINRShort(value)
    : format === 'percent' ? `${value}%`
    : value.toLocaleString('en-IN')

  const sparkPoints = sparklineData.map((v, i) => ({ v }))

  return (
    <div
      className="bg-bg-surface border border-border rounded-md p-4 shadow-card hover:shadow-glow hover:-translate-y-0.5 transition-all duration-200 animate-card flex flex-col gap-3 relative"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Header row */}
      <div className="flex items-start justify-between">
        <div className={cn('w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0', iconBg)}>
          <Icon className={cn('w-5 h-5', iconColor)} />
        </div>
        <button className="text-text-muted hover:text-text-heading transition-colors">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      {/* Value */}
      <div>
        <p className="text-text-muted text-xs font-medium mb-0.5">{title}</p>
        <p className="font-heading text-2xl font-bold text-text-heading animate-count">{displayValue}</p>
      </div>

      {/* Change + sparkline */}
      <div className="flex items-end justify-between gap-2">
        <div className={cn('flex items-center gap-1 text-xs font-mono', isPositive ? 'text-success' : 'text-danger')}>
          {isPositive ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          <span>{isPositive ? '+' : ''}{change.toFixed(1)}% vs yesterday</span>
        </div>
      </div>

      {/* Sparkline */}
      {sparkPoints.length > 0 && (
        <div className="h-12 -mx-4 -mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparkPoints}>
              <defs>
                <linearGradient id={`grad-${title.replace(/\s+/g, '-')}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a1a1aa" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#a1a1aa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Line
                type="monotone"
                dataKey="v"
                stroke="#a1a1aa"
                strokeWidth={1.5}
                dot={false}
                isAnimationActive={true}
                animationDuration={800}
                animationEasing="ease-out"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
