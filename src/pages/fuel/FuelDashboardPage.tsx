import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts'
import { Fuel, AlertOctagon, TrendingDown, CreditCard, ChevronRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'
import { fuelData, fuelIntel, trucks } from '@/data'
import { formatINR } from '@/lib/utils'

export default function FuelDashboardPage() {
  // Anomaly mock list
  const anomalies = [
    { id: 1, registration: 'MH12AB5678', driver: 'Ramesh Kumar', route: 'Mumbai → Chennai', expected: 420, actual: 462, deviation: 42, severity: 'warning' },
    { id: 2, registration: 'RJ14IJ7890', driver: 'Imran Khan', route: 'Lucknow → Surat', expected: 280, actual: 325, deviation: 45, severity: 'critical' },
    { id: 3, registration: 'MH04PQ8888', driver: 'Deepak Nair', route: 'Pune Depot (Idle)', expected: 0, actual: 28, deviation: 28, severity: 'critical' },
  ]

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader title="Fuel Command Center" subtitle="Monitor fuel economics, average efficiency, and leakage patterns" />
        <Link
          to="/fuel/log"
          className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-zinc-200 text-black text-xs font-semibold rounded-sm transition-colors"
        >
          Add Fuel Entry
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Main content grid */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* KPI Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card flex items-center justify-between">
            <div>
              <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Total Fuel Spend (Today)</p>
              <p className="font-heading text-xl font-bold text-white mt-1">{formatINR(fuelIntel.spendToday)}</p>
              <p className="text-[10px] text-danger mt-1 flex items-center gap-0.5">
                <TrendingDown className="w-3 h-3 rotate-180" />
                +8.4% vs last month
              </p>
            </div>
            <div className="w-10 h-10 rounded-md bg-white/5 border border-border flex items-center justify-center text-text-muted">
              <Fuel className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card flex items-center justify-between">
            <div>
              <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Fleet Efficiency Avg</p>
              <p className="font-heading text-xl font-bold text-white mt-1">{fuelIntel.avgEfficiency.toFixed(2)} km/l</p>
              <p className="text-[10px] text-success mt-1 flex items-center gap-0.5">
                +2.1% improvement
              </p>
            </div>
            <div className="w-10 h-10 rounded-md bg-white/5 border border-border flex items-center justify-center text-text-muted">
              <TrendingDown className="w-5 h-5 rotate-90" />
            </div>
          </div>

          <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card flex items-center justify-between">
            <div>
              <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">IOCL Fleet Balance</p>
              <p className="font-heading text-xl font-bold text-white mt-1">{formatINR(184300)}</p>
              <p className="text-[10px] text-text-muted mt-1">Refills automatically at ₹50,000</p>
            </div>
            <div className="w-10 h-10 rounded-md bg-white/5 border border-border flex items-center justify-center text-text-muted">
              <CreditCard className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Spend Chart */}
          <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card">
            <p className="text-xs font-semibold text-text-heading mb-3">Daily Fuel Spend Trend</p>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={fuelData.weeklySpend} margin={{ left: -10, right: 10, top: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: '#121212', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', fontSize: 11 }}
                    itemStyle={{ color: '#e2e8f0' }}
                    formatter={(value: number) => [formatINR(value), 'Spend']}
                  />
                  <Bar dataKey="amount" fill="#ffffff" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Efficiency Trend Line Chart */}
          <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card">
            <p className="text-xs font-semibold text-text-heading mb-3">Average KMPL Trend</p>
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={fuelData.efficiencyTrend} margin={{ left: -10, right: 10, top: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[3.0, 4.2]} tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: '#121212', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', fontSize: 11 }}
                    itemStyle={{ color: '#e2e8f0' }}
                    formatter={(value: number) => [`${value} km/l`, 'Efficiency']}
                  />
                  <Line type="monotone" dataKey="kmpl" stroke="#ffffff" strokeWidth={2} dot={{ stroke: '#000000', strokeWidth: 1.5, fill: '#ffffff', r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Anomalies & Leakage Audit */}
        <div className="bg-bg-surface border border-border rounded-md shadow-card overflow-hidden">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <AlertOctagon className="w-4 h-4 text-danger" />
              <p className="text-xs font-semibold text-text-heading">Pilferage & Fuel Anomaly Alerts</p>
            </div>
            <Link to="/fuel/pilferage-alerts" className="text-[11px] text-text-muted hover:text-white flex items-center gap-0.5">
              Detailed Audit Logs <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-bg-surface2 text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                  <th className="py-2.5 px-4">Vehicle</th>
                  <th className="py-2.5 px-4">Driver</th>
                  <th className="py-2.5 px-4">Route</th>
                  <th className="py-2.5 px-4 text-right">Expected (L)</th>
                  <th className="py-2.5 px-4 text-right">Actual (L)</th>
                  <th className="py-2.5 px-4 text-right">Variance (L)</th>
                  <th className="py-2.5 px-4 text-right">Severity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-xs text-text-primary">
                {anomalies.map((anom) => (
                  <tr key={anom.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono font-medium text-white">{anom.registration}</td>
                    <td className="py-3 px-4">{anom.driver}</td>
                    <td className="py-3 px-4 text-text-muted">{anom.route}</td>
                    <td className="py-3 px-4 text-right font-mono">{anom.expected}L</td>
                    <td className="py-3 px-4 text-right font-mono text-white">{anom.actual}L</td>
                    <td className="py-3 px-4 text-right font-mono text-danger font-semibold">+{anom.deviation}L</td>
                    <td className="py-3 px-4 text-right">
                      <span className={`inline-block px-2 py-0.5 text-[9px] font-bold uppercase rounded-full ${
                        anom.severity === 'critical' ? 'bg-danger/10 text-danger' : 'bg-warning/10 text-warning'
                      }`}>
                        {anom.severity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
