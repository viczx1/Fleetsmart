import { useState, useMemo } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  Download, 
  Calendar, 
  ArrowUpRight, 
  ArrowDownRight, 
  Percent, 
  PieChart as PieIcon, 
  BarChart4, 
  ChevronRight,
  RefreshCw,
  AlertTriangle
} from 'lucide-react'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

// Mock monthly P&L historical data
const MONTHLY_PL_DATA = [
  { month: 'Jan 26', revenue: 7500000, expenses: 5000000, profit: 2500000 },
  { month: 'Feb 26', revenue: 8200000, expenses: 5300000, profit: 2900000 },
  { month: 'Mar 26', revenue: 9000000, expenses: 5800000, profit: 3200000 },
  { month: 'Apr 26', revenue: 8500000, expenses: 5500000, profit: 3000000 },
  { month: 'May 26', revenue: 8800000, expenses: 5700000, profit: 3100000 },
  { month: 'Jun 26', revenue: 9240000, expenses: 5895000, profit: 3345000 }
]

// Mock expense breakdown
const EXPENSE_CATEGORIES = [
  { name: 'Fuel Intelligence', value: 3810000, percentage: '64.6%', color: '#ffffff' },
  { name: 'Driver Allowances & Wages', value: 1250000, percentage: '21.2%', color: '#8e8e93' },
  { name: 'FASTag Tolls', value: 480000, percentage: '8.1%', color: '#27272a' },
  { name: 'Vehicle Maintenance', value: 355000, percentage: '6.0%', color: '#4b5563' }
]

// Mock vehicle profitability performance rankings
const TRUCK_PROFITABILITY = [
  { registration: 'MH12QW1234', revenue: 850000, cost: 510000, profit: 340000, margin: 40.0, rank: 'top' },
  { registration: 'KA51AA9999', revenue: 780000, cost: 480000, profit: 300000, margin: 38.4, rank: 'top' },
  { registration: 'DL01XX5555', revenue: 910000, cost: 582000, profit: 328000, margin: 36.0, rank: 'top' },
  { registration: 'GJ01ZZ7777', revenue: 320000, cost: 290000, profit: 30000, margin: 9.3, rank: 'bottom' },
  { registration: 'HR55Z8888', revenue: 450000, cost: 410000, profit: 40000, margin: 8.8, rank: 'bottom' },
  { registration: 'UP16T4321', revenue: 280000, cost: 310000, profit: -30000, margin: -10.7, rank: 'bottom' }
]

export default function PnlDashboardPage() {
  const [selectedRange, setSelectedRange] = useState<'3m' | '6m'>('6m')

  const chartData = useMemo(() => {
    if (selectedRange === '3m') return MONTHLY_PL_DATA.slice(3)
    return MONTHLY_PL_DATA
  }, [selectedRange])

  const totals = useMemo(() => {
    const rev = chartData.reduce((sum, item) => sum + item.revenue, 0)
    const exp = chartData.reduce((sum, item) => sum + item.expenses, 0)
    const prof = rev - exp
    const margin = rev > 0 ? (prof / rev) * 100 : 0
    return {
      revenue: rev,
      expenses: exp,
      profit: prof,
      margin: margin.toFixed(1)
    }
  }, [chartData])

  const formatRupee = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value)
  }

  const handleExport = () => {
    toast.success('P&L Ledger Export Completed', {
      description: 'The audited financial statement for June 2026 was downloaded.'
    })
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader 
          title="Profit & Loss Dashboard" 
          subtitle="Real-time gross margin audits, freight billing yields, and operational overhead distributions" 
        />
        <div className="flex items-center gap-2">
          <button 
            onClick={() => toast.info('Refreshed P&L ledger details')}
            className="p-2 border border-border text-text-muted hover:text-white rounded-sm hover:bg-bg-surface2 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={handleExport}
            className="px-3 py-1.5 bg-white text-black hover:bg-zinc-200 text-xs font-semibold rounded-sm transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            Export Statement
          </button>
        </div>
      </div>

      {/* KPI Ribbon */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-border divide-y md:divide-y-0 md:divide-x divide-border bg-bg-surface flex-shrink-0">
        <div className="p-4">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Gross Operating Revenue</p>
          <p className="text-xl font-bold text-white mt-1">{formatRupee(totals.revenue)}</p>
          <span className="text-[10px] text-text-muted">Total Freight Invoiced</span>
        </div>
        <div className="p-4">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Total Operating Costs</p>
          <p className="text-xl font-bold text-white mt-1">{formatRupee(totals.expenses)}</p>
          <span className="text-[10px] text-text-muted">Fuel, Salaries, FASTag, Repairs</span>
        </div>
        <div className="p-4 bg-white/[0.01]">
          <p className="text-[10px] text-white uppercase font-bold tracking-wider">Net Yield / Profit</p>
          <p className="text-xl font-bold text-white mt-1">{formatRupee(totals.profit)}</p>
          <span className="text-[10px] text-success font-semibold flex items-center gap-0.5 mt-0.5">
            <TrendingUp className="w-3.5 h-3.5" /> Profit Margin positive
          </span>
        </div>
        <div className="p-4">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Operating Margin (%)</p>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-xl font-bold text-white">{totals.margin}%</p>
            <span className="text-xs bg-white/10 px-1.5 py-0.5 rounded font-bold font-mono">Yield</span>
          </div>
          <span className="text-[10px] text-text-muted">Net profit margin percentage</span>
        </div>
      </div>

      {/* Charts & Table Dashboard Grid */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          
          {/* Chart 1: Revenue vs Cost (Left 2 cols on desktop) */}
          <div className="lg:col-span-2 bg-bg-surface border border-border rounded-md p-4 flex flex-col h-[320px]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-text-primary flex items-center gap-1.5">
                <BarChart4 className="w-4 h-4 text-text-muted" />
                Monthly Revenue vs Expenses
              </h3>
              <div className="bg-black border border-border p-0.5 rounded flex gap-1">
                <button
                  onClick={() => setSelectedRange('3m')}
                  className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded-sm ${
                    selectedRange === '3m' ? 'bg-white text-black' : 'text-text-muted hover:text-white'
                  }`}
                >
                  3 Months
                </button>
                <button
                  onClick={() => setSelectedRange('6m')}
                  className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded-sm ${
                    selectedRange === '6m' ? 'bg-white text-black' : 'text-text-muted hover:text-white'
                  }`}
                >
                  6 Months
                </button>
              </div>
            </div>

            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 5, right: 5, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                  <XAxis dataKey="month" stroke="#8e8e93" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#8e8e93" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v/100000}L`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px' }}
                    labelStyle={{ color: '#fff', fontSize: '11px', fontWeight: 'bold' }}
                    itemStyle={{ fontSize: '11px' }}
                    formatter={(v: number) => [formatRupee(v), '']}
                  />
                  <Bar dataKey="revenue" name="Revenue" fill="#ffffff" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="expenses" name="Expenses" fill="#4b5563" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Expenses Cost Share (Right 1 col on desktop) */}
          <div className="bg-bg-surface border border-border rounded-md p-4 flex flex-col h-[320px]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-text-primary flex items-center gap-1.5 mb-3">
              <PieIcon className="w-4 h-4 text-text-muted" />
              Operating Costs Breakdown
            </h3>
            
            <div className="flex-1 flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="90%">
                <PieChart>
                  <Pie
                    data={EXPENSE_CATEGORIES}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {EXPENSE_CATEGORIES.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px' }}
                    itemStyle={{ fontSize: '11px', color: '#fff' }}
                    formatter={(v: number) => [formatRupee(v), '']}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Total</span>
                <span className="text-sm font-bold text-white">₹59.0L</span>
              </div>
            </div>

            <div className="mt-2 space-y-1.5">
              {EXPENSE_CATEGORIES.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-[10px]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></span>
                    <span className="text-text-muted">{item.name}</span>
                  </div>
                  <span className="font-semibold text-white">{item.percentage}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Table Area: Vehicle P&L Yield Rankings */}
        <div className="bg-bg-surface border border-border rounded-md p-4">
          <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-text-primary">
              Asset Profitability Yield Rankings (YTD)
            </h3>
            <span className="text-[10px] text-text-muted flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5 text-warning" /> Underperforming trucks require logistics review
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Top Profitable Vehicles */}
            <div className="border border-border rounded-md bg-black/30 overflow-hidden">
              <div className="bg-bg-surface2 p-2 border-b border-border flex items-center justify-between">
                <span className="text-[10px] text-success font-bold uppercase tracking-wider flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5" /> Top Margin Vehicles
                </span>
                <span className="text-[9px] text-text-muted">Target Margin: &gt;30%</span>
              </div>
              <div className="divide-y divide-border">
                {TRUCK_PROFITABILITY.filter(t => t.rank === 'top').map((truck) => (
                  <div key={truck.registration} className="p-3 flex items-center justify-between">
                    <div>
                      <span className="font-mono font-bold text-xs text-white bg-bg-surface2 px-1.5 py-0.5 rounded border border-border">
                        {truck.registration}
                      </span>
                      <div className="text-[10px] text-text-muted mt-1.5 flex gap-3">
                        <span>Revenue: {formatRupee(truck.revenue)}</span>
                        <span>Expenses: {formatRupee(truck.cost)}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-white">+{formatRupee(truck.profit)}</p>
                      <span className="text-[10px] font-semibold text-success font-mono">{truck.margin}% margin</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Profitable Vehicles */}
            <div className="border border-border rounded-md bg-black/30 overflow-hidden">
              <div className="bg-bg-surface2 p-2 border-b border-border flex items-center justify-between">
                <span className="text-[10px] text-danger font-bold uppercase tracking-wider flex items-center gap-1">
                  <ArrowDownRight className="w-3.5 h-3.5" /> Margin Exception Logs
                </span>
                <span className="text-[9px] text-text-muted">Underperformance List</span>
              </div>
              <div className="divide-y divide-border">
                {TRUCK_PROFITABILITY.filter(t => t.rank === 'bottom').map((truck) => (
                  <div key={truck.registration} className="p-3 flex items-center justify-between">
                    <div>
                      <span className="font-mono font-bold text-xs text-white bg-bg-surface2 px-1.5 py-0.5 rounded border border-border">
                        {truck.registration}
                      </span>
                      <div className="text-[10px] text-text-muted mt-1.5 flex gap-3">
                        <span>Revenue: {formatRupee(truck.revenue)}</span>
                        <span>Expenses: {formatRupee(truck.cost)}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-xs font-bold ${truck.profit < 0 ? 'text-danger' : 'text-white'}`}>
                        {truck.profit < 0 ? '' : '+'}{formatRupee(truck.profit)}
                      </p>
                      <span className={`text-[10px] font-semibold font-mono ${truck.profit < 0 ? 'text-danger' : 'text-warning'}`}>
                        {truck.margin}% margin
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}
