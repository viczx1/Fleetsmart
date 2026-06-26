import { useState, useMemo } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight, 
  Download, 
  Calendar, 
  Info,
  RefreshCw,
  Plus
} from 'lucide-react'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts'

// Mock forecast data for 30/60/90 days
const FORECAST_DATA = [
  { day: 'Day 10', label: '10 Days Out', inflow: 820000, outflow: 610000, net: 210000 },
  { day: 'Day 20', label: '20 Days Out', inflow: 1450000, outflow: 1080000, net: 370000 },
  { day: 'Day 30', label: '30 Days Out', inflow: 2280000, outflow: 1640000, net: 640000 },
  { day: 'Day 40', label: '40 Days Out', inflow: 3050000, outflow: 2100000, net: 950000 },
  { day: 'Day 50', label: '50 Days Out', inflow: 3810000, outflow: 2520000, net: 1290000 },
  { day: 'Day 60', label: '60 Days Out', inflow: 4570000, outflow: 2980000, net: 1590000 },
  { day: 'Day 70', label: '70 Days Out', inflow: 5240000, outflow: 3450000, net: 1790000 },
  { day: 'Day 80', label: '80 Days Out', inflow: 5920000, outflow: 3810000, net: 2110000 },
  { day: 'Day 90', label: '90 Days Out', inflow: 6800000, outflow: 4250000, net: 2550000 }
]

// Mock upcoming cash transactions
const PROJECTED_TRANSACTIONS = [
  { id: 'txn-1', date: '2026-06-28', description: 'Tata Motors - Freight Invoicing cleared', type: 'inflow', amount: 480000, category: 'Freight Revenue', confidence: 'high' },
  { id: 'txn-2', date: '2026-06-30', description: 'IOCL Fuel Credit Settlement', type: 'outflow', amount: 285000, category: 'Fuel Expense', confidence: 'high' },
  { id: 'txn-3', date: '2026-07-02', description: 'NHAI Fastag Automatic Wallet Top-up', type: 'outflow', amount: 80000, category: 'Tolls', confidence: 'medium' },
  { id: 'txn-4', date: '2026-07-05', description: 'JSW Steel - Advance Payment for Dispatch', type: 'inflow', amount: 320000, category: 'Customer Advance', confidence: 'medium' },
  { id: 'txn-5', date: '2026-07-10', description: 'Quarterly Tyre Replacement - Fleet Section B', type: 'outflow', amount: 150000, category: 'Maintenance', confidence: 'high' },
  { id: 'txn-6', date: '2026-07-12', description: 'Reliance Retail - Pending Ledger Balance', type: 'inflow', amount: 650000, category: 'Freight Revenue', confidence: 'low' }
]

export default function CashFlowPage() {
  const [timeframe, setTimeframe] = useState<'30' | '60' | '90'>('90')
  const [txnFilter, setTxnFilter] = useState<'all' | 'inflow' | 'outflow'>('all')

  const chartData = useMemo(() => {
    if (timeframe === '30') return FORECAST_DATA.slice(0, 3)
    if (timeframe === '60') return FORECAST_DATA.slice(0, 6)
    return FORECAST_DATA
  }, [timeframe])

  const totals = useMemo(() => {
    const finalPoint = chartData[chartData.length - 1]
    return {
      inflow: finalPoint.inflow,
      outflow: finalPoint.outflow,
      net: finalPoint.net,
      startingBalance: 1245000 // Mock cash-in-hand starting balance
    }
  }, [chartData])

  const filteredTxns = useMemo(() => {
    if (txnFilter === 'all') return PROJECTED_TRANSACTIONS
    return PROJECTED_TRANSACTIONS.filter(t => t.type === txnFilter)
  }, [txnFilter])

  const formatRupee = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value)
  }

  const handleExport = () => {
    toast.success('Cash Flow Forecast compilation successful', {
      description: `Generated projections for next ${timeframe} days. PDF download triggered.`
    })
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Page Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader 
          title="Cash Flow Analytics" 
          subtitle="Proactive operating cash inflows vs planned logistics expense forecasting" 
        />
        <div className="flex items-center gap-2">
          <button 
            onClick={() => toast.info('Refreshed latest billing & expense ledger projections')}
            className="p-2 border border-border text-text-muted hover:text-white rounded-sm hover:bg-bg-surface2 transition-all"
            title="Refresh Ledger"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={handleExport}
            className="px-3 py-1.5 bg-white text-black hover:bg-zinc-200 text-xs font-semibold rounded-sm transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            Export Forecast
          </button>
        </div>
      </div>

      {/* KPI Ribbons */}
      <div className="grid grid-cols-1 md:grid-cols-4 border-b border-border divide-y md:divide-y-0 md:divide-x divide-border bg-bg-surface flex-shrink-0">
        <div className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Starting Balance</span>
            <DollarSign className="w-4 h-4 text-text-muted" />
          </div>
          <p className="text-lg font-bold text-white mt-1">{formatRupee(totals.startingBalance)}</p>
          <span className="text-[10px] text-text-muted">Cleared Cash-in-hand</span>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-success uppercase font-bold tracking-wider">Projected Inflows</span>
            <div className="w-6 h-6 rounded-full bg-success/10 flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5 text-success" />
            </div>
          </div>
          <p className="text-lg font-bold text-white mt-1">{formatRupee(totals.inflow)}</p>
          <span className="text-[10px] text-text-muted">Expected next {timeframe} days</span>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-danger uppercase font-bold tracking-wider">Projected Outflows</span>
            <div className="w-6 h-6 rounded-full bg-danger/10 flex items-center justify-center">
              <ArrowDownRight className="w-3.5 h-3.5 text-danger" />
            </div>
          </div>
          <p className="text-lg font-bold text-white mt-1">{formatRupee(totals.outflow)}</p>
          <span className="text-[10px] text-text-muted">Scheduled cash commitments</span>
        </div>
        <div className="p-4 bg-white/[0.02]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-white uppercase font-bold tracking-wider">Net Surplus / Deficit</span>
            <span className="text-xs font-mono font-bold text-success bg-success/10 px-1.5 py-0.5 rounded">+{timeframe}d</span>
          </div>
          <p className="text-lg font-bold text-white mt-1">{formatRupee(totals.net)}</p>
          <span className="text-[10px] text-success font-semibold flex items-center gap-0.5 mt-0.5">
            <TrendingUp className="w-3.5 h-3.5" /> Positive Net Operating Cash
          </span>
        </div>
      </div>

      {/* Main Area: Forecast Chart & Ledger List */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-hidden">
        
        {/* Left Area: Projections Recharts Chart */}
        <div className="flex-1 border-r border-border p-4 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between mb-4 flex-shrink-0">
            <h3 className="text-xs font-bold uppercase tracking-wider text-text-primary flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-text-muted" />
              Cash Inflow vs Outflow Forecast Curve
            </h3>

            {/* Timeframe selector */}
            <div className="bg-bg-surface border border-border p-0.5 rounded flex gap-1">
              {(['30', '60', '90'] as const).map(days => (
                <button
                  key={days}
                  onClick={() => setTimeframe(days)}
                  className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm transition-colors ${
                    timeframe === days 
                      ? 'bg-white text-black font-semibold' 
                      : 'text-text-muted hover:text-white'
                  }`}
                >
                  {days} Days
                </button>
              ))}
            </div>
          </div>

          {/* Recharts container */}
          <div className="flex-1 bg-bg-surface border border-border rounded-md p-4 min-h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorInflow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffffff" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#ffffff" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorOutflow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8e8e93" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#8e8e93" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis 
                  dataKey="day" 
                  stroke="#8e8e93" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#8e8e93" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(v) => `₹${v / 100000}L`} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px' }}
                  labelStyle={{ color: '#fff', fontSize: '11px', fontWeight: 'bold' }}
                  itemStyle={{ fontSize: '11px' }}
                  formatter={(value: number) => [formatRupee(value), '']}
                />
                <Area 
                  type="monotone" 
                  dataKey="inflow" 
                  name="Inflow (Revenue)"
                  stroke="#ffffff" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorInflow)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="outflow" 
                  name="Outflow (Expenses)"
                  stroke="#8e8e93" 
                  strokeDasharray="4 4"
                  strokeWidth={1.5}
                  fillOpacity={1} 
                  fill="url(#colorOutflow)" 
                />
              </AreaChart>
            </ResponsiveContainer>
            
            <div className="absolute bottom-2 right-4 flex gap-4 text-[10px] text-text-muted bg-black/80 px-2 py-1 rounded border border-border">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-0.5 bg-white"></span> Projected Inflow</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-0.5 border-t border-dashed border-text-muted"></span> Projected Outflow</span>
            </div>
          </div>
        </div>

        {/* Right Area: Projected Transactions Ledger */}
        <div className="w-full xl:w-[460px] p-4 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between mb-3 flex-shrink-0">
            <span className="text-xs font-bold uppercase tracking-wider text-text-primary">
              Forecast Ledger
            </span>

            {/* Filter buttons */}
            <div className="flex gap-1">
              {(['all', 'inflow', 'outflow'] as const).map(filter => (
                <button
                  key={filter}
                  onClick={() => setTxnFilter(filter)}
                  className={`px-2 py-1 text-[9px] font-bold uppercase tracking-wider rounded-sm border ${
                    txnFilter === filter
                      ? 'bg-white text-black border-white'
                      : 'bg-black text-text-muted border-border hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Ledger Table */}
          <div className="flex-1 overflow-y-auto border border-border rounded-md bg-bg-surface divide-y divide-border">
            {filteredTxns.map((txn) => (
              <div 
                key={txn.id} 
                className="p-3 flex items-center justify-between gap-3 hover:bg-white/[0.01] transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-text-muted">{txn.date}</span>
                    <span className={`px-1.5 py-0.2 text-[8px] font-bold uppercase rounded-sm border ${
                      txn.type === 'inflow' 
                        ? 'bg-success/10 text-success border-success/20' 
                        : 'bg-danger/10 text-danger border-danger/20'
                    }`}>
                      {txn.type}
                    </span>
                    <span className={`text-[8px] font-bold uppercase px-1 rounded-sm bg-zinc-800 text-zinc-400 border border-zinc-700`}>
                      {txn.confidence} conf
                    </span>
                  </div>
                  <p className="text-xs font-medium text-white">{txn.description}</p>
                  <span className="text-[10px] text-text-muted">{txn.category}</span>
                </div>
                <div className="text-right">
                  <p className={`text-xs font-bold ${txn.type === 'inflow' ? 'text-white' : 'text-text-muted'}`}>
                    {txn.type === 'inflow' ? '+' : '-'}{formatRupee(txn.amount)}
                  </p>
                  <button 
                    onClick={() => {
                      if (txn.type === 'inflow') {
                        toast.success(`Sent ledger reminder request for: ${txn.description}`)
                      } else {
                        toast.success(`Cleared payment release draft for: ${txn.description}`)
                      }
                    }}
                    className="text-[9px] text-white hover:underline mt-1 cursor-pointer block text-right w-full"
                  >
                    {txn.type === 'inflow' ? 'Send Reminder' : 'Release Draft'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Action Footer */}
          <div className="mt-3 flex-shrink-0">
            <button 
              onClick={() => toast.success('Mock transaction recorder opened.')}
              className="w-full py-2 bg-white text-black hover:bg-zinc-200 text-xs font-bold rounded-sm transition-colors flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Projected Flow
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
