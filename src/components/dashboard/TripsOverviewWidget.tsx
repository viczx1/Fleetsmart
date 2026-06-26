import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { Link } from 'react-router-dom'
import { tripsOverview } from '@/data'
import { ArrowRight } from 'lucide-react'

const segments = [
  { key: 'inTransit',  label: 'In Transit', color: '#e4e4e7' },
  { key: 'delivered',  label: 'Delivered',  color: '#10b981' },
  { key: 'planned',    label: 'Planned',    color: '#3b82f6' },
  { key: 'delayed',    label: 'Delayed',    color: '#ef4444' },
  { key: 'cancelled',  label: 'Cancelled',  color: '#6b7280' },
]

export default function TripsOverviewWidget() {
  const data = segments.map((s) => ({
    name: s.label,
    value: tripsOverview[s.key as keyof typeof tripsOverview],
    color: s.color,
  }))
  const total = data.reduce((sum, d) => sum + d.value, 0)

  return (
    <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card h-full flex flex-col animate-card">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-text-heading">Trips Overview</p>
        <Link to="/trips" className="text-brand text-xs flex items-center gap-1 hover:text-brand-lighter transition-colors">
          View All <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Donut Chart */}
      <div className="relative h-36 flex-shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={48}
              outerRadius={68}
              paddingAngle={2}
              dataKey="value"
              isAnimationActive={true}
              animationBegin={200}
              animationDuration={800}
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ background: '#121212', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px' }}
              itemStyle={{ color: '#e2e8f0', fontSize: 12 }}
              formatter={(value: number, name: string) => [`${value} trips`, name]}
            />
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="font-heading font-bold text-xl text-text-heading">{total}</p>
          <p className="text-text-muted text-[10px]">Total Trips</p>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-1.5 flex-1 mt-2">
        {data.map((entry) => {
          const pct = ((entry.value / total) * 100).toFixed(0)
          return (
            <div key={entry.name} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: entry.color }} />
                <span className="text-text-muted">{entry.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-text-heading font-medium">{entry.value}</span>
                <span className="font-mono text-[10px] px-1 py-0.5 rounded-full text-white/70" style={{ background: entry.color + '33' }}>{pct}%</span>
              </div>
            </div>
          )
        })}
      </div>

      <Link to="/trips?view=dispatch" className="mt-3 text-xs text-text-muted hover:text-brand transition-colors flex items-center gap-1">
        View Dispatch Board <ArrowRight className="w-3 h-3" />
      </Link>
    </div>
  )
}
