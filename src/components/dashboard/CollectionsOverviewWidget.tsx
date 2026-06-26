import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { Link } from 'react-router-dom'
import { collectionsAging, dashboardKpis } from '@/data'
import { formatINR, formatINRShort } from '@/lib/utils'
import { TrendingUp } from 'lucide-react'

export default function CollectionsOverviewWidget() {
  const total = dashboardKpis.collectionsToday.value
  const change = dashboardKpis.collectionsToday.change

  return (
    <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card h-full flex flex-col animate-card" style={{ animationDelay: '250ms' }}>
      <div className="flex items-center justify-between mb-1">
        <p className="text-sm font-semibold text-text-heading">Collections Overview</p>
        <Link to="/finance/receivables" className="text-xs text-brand hover:text-brand-lighter transition-colors">View All</Link>
      </div>

      {/* Total */}
      <div className="flex items-end gap-2 mb-3">
        <p className="font-heading font-bold text-xl text-text-heading tabular-nums">{formatINR(total)}</p>
        <div className="flex items-center gap-1 text-xs text-success font-mono mb-0.5">
          <TrendingUp className="w-3 h-3" />
          +{change.toFixed(1)}% vs yesterday
        </div>
      </div>
      <p className="text-[10px] text-text-muted -mt-2 mb-3">Total Collections Today</p>

      {/* Bar Chart */}
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={collectionsAging} barSize={28}>
            <XAxis
              dataKey="label"
              tick={{ fill: 'rgba(255,255,255,0.55)', fontSize: 9 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{ background: '#121212', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', fontSize: 11 }}
              itemStyle={{ color: '#e2e8f0' }}
              formatter={(value: number) => [formatINR(value), 'Amount']}
              cursor={{ fill: 'rgba(255,255,255,0.04)' }}
            />
            <Bar dataKey="amount" radius={[4, 4, 0, 0]} isAnimationActive animationDuration={800}>
              {collectionsAging.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-1 mt-2">
        {collectionsAging.map((bucket) => (
          <div key={bucket.label} className="flex items-center gap-1.5 text-[10px]">
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: bucket.color }} />
            <span className="text-text-muted">{bucket.label}</span>
            <span className="font-mono text-text-heading ml-auto">{formatINRShort(bucket.amount)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
