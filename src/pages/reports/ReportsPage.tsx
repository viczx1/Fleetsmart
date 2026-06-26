import { useState } from 'react'
import { 
  FileText, 
  Download, 
  Calendar, 
  Filter, 
  FileSpreadsheet, 
  FileCheck, 
  Play, 
  Clock, 
  ChevronRight,
  TrendingUp,
  MapPin,
  ShieldCheck,
  Fuel,
  Coins
} from 'lucide-react'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'

interface ReportModule {
  id: string
  name: string
  description: string
  category: 'ops' | 'finance' | 'compliance'
  icon: any
}

const REPORT_MODULES: ReportModule[] = [
  { id: 'rep-ops-01', name: 'Trip Dispatch Performance', description: 'Lifecycle tracking delays, ETA violations, and operator logs', category: 'ops', icon: MapPin },
  { id: 'rep-ops-02', name: 'FASTag Toll summary log', description: 'Toll plaza charges, geofence crossovers, and vehicle debits', category: 'ops', icon: MapPin },
  { id: 'rep-fin-01', name: 'General Financial Ledger', description: 'Profit & Loss, receivables balance, and expense claim invoices', category: 'finance', icon: Coins },
  { id: 'rep-fin-02', name: 'Fuel Consumption Audit', description: 'HPCL cards, expected vs actual KMPL, and pilferage alerts', category: 'finance', icon: Fuel },
  { id: 'rep-comp-01', name: 'Vehicle Expiration Calendar', description: 'Permits, PUC policies, fitness tests, and driver licenses', category: 'compliance', icon: ShieldCheck },
  { id: 'rep-comp-02', name: 'Driver Safety Scores Ledger', description: 'Harsh braking alerts, speed warnings, and driver rankings', category: 'compliance', icon: ShieldCheck }
]

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState<string>('rep-ops-01')
  const [timeframe, setTimeframe] = useState<string>('30d')
  const [exportFormat, setExportFormat] = useState<'csv' | 'pdf' | 'xlsx'>('csv')
  const [generating, setGenerating] = useState(false)

  const activeReportInfo = REPORT_MODULES.find(r => r.id === selectedReport)

  const handleGenerate = () => {
    setGenerating(true)
    toast.info('Generating report, compiling data rows...')
    
    setTimeout(() => {
      setGenerating(false)
      toast.success('Report generation completed!', {
        description: `Downloaded: ${activeReportInfo?.name.toLowerCase().replace(/ /g, '_')}_forecast.${exportFormat}`
      })
    }, 2000)
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader 
          title="Reports & Analytics Center" 
          subtitle="Generate, customize, and export operational metrics, fleet performance, and corporate finance logs" 
        />
      </div>

      {/* Main Grid Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Side: Select Report Module */}
        <div className="w-full lg:w-[480px] border-r border-border p-4 flex flex-col gap-3 overflow-y-auto flex-shrink-0">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider mb-1">Select Report Module</p>
          
          <div className="space-y-2">
            {REPORT_MODULES.map(report => {
              const Icon = report.icon
              const isSelected = selectedReport === report.id
              return (
                <div 
                  key={report.id}
                  onClick={() => setSelectedReport(report.id)}
                  className={`border rounded-md p-3.5 cursor-pointer transition-all flex items-start gap-3 ${
                    isSelected 
                      ? 'bg-white border-white' 
                      : 'bg-bg-surface border-border hover:border-white/10 hover:bg-bg-surface2'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    isSelected ? 'bg-black text-white' : 'bg-white/5 text-text-muted'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className={`text-xs font-bold truncate ${isSelected ? 'text-black' : 'text-white'}`}>
                        {report.name}
                      </h4>
                      <span className={`text-[8px] font-bold uppercase px-1.5 py-0.2 rounded-sm border ${
                        isSelected 
                          ? 'bg-black text-white border-black' 
                          : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                      }`}>
                        {report.category}
                      </span>
                    </div>
                    <p className={`text-[10px] mt-1 leading-normal ${isSelected ? 'text-black/70' : 'text-text-muted'}`}>
                      {report.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right Side: Parameter Settings & Generation */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          
          {/* Active Config Header */}
          <div className="bg-bg-surface border border-border rounded-md p-4 space-y-4">
            <div>
              <span className="text-[9px] uppercase font-bold tracking-wider text-text-muted bg-white/5 border border-border px-2 py-0.5 rounded">
                Active Report Module
              </span>
              <h3 className="text-sm font-bold text-white mt-2">
                {activeReportInfo?.name}
              </h3>
              <p className="text-xs text-text-muted mt-1">
                {activeReportInfo?.description}
              </p>
            </div>

            <div className="border-t border-border/40 pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Date Filter */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Date Timeframe</label>
                <select
                  value={timeframe}
                  onChange={e => setTimeframe(e.target.value)}
                  className="w-full bg-black border border-border rounded-sm py-2 px-3 text-xs text-white focus:outline-none"
                >
                  <option value="today">Today (Realtime)</option>
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days (June 2026)</option>
                  <option value="90d">Last 90 Days (Q2 2026)</option>
                  <option value="ytd">Year-to-Date (YTD)</option>
                </select>
              </div>

              {/* Format selection */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Export Format</label>
                <div className="flex bg-black border border-border p-0.5 rounded">
                  {(['csv', 'pdf', 'xlsx'] as const).map(fmt => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setExportFormat(fmt)}
                      className={`flex-1 py-1.5 text-[10px] font-bold uppercase rounded-sm transition-colors ${
                        exportFormat === fmt 
                          ? 'bg-white text-black font-semibold' 
                          : 'text-text-muted hover:text-white'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Run Button */}
            <div className="pt-2 border-t border-border/40 flex justify-end">
              <button
                onClick={handleGenerate}
                disabled={generating}
                className="w-full sm:w-auto px-5 py-2.5 bg-white text-black hover:bg-zinc-200 text-xs font-bold rounded-sm transition-colors flex items-center justify-center gap-2"
              >
                {generating ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Compiling Data...
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-black" />
                    Compile & Export Report
                  </>
                )}
              </button>
            </div>
          </div>

          {/* History Panel */}
          <div className="bg-bg-surface border border-border rounded-md p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary mb-3">
              Generated Reports History
            </h4>
            
            <div className="divide-y divide-border/60 text-xs">
              <div className="py-2.5 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">fuel_audit_may_2026.xlsx</p>
                  <span className="text-[10px] text-text-muted">Generated by neha.acct | 2.1 MB</span>
                </div>
                <button 
                  onClick={() => toast.success('Downloaded historical report')}
                  className="p-1.5 border border-border hover:bg-bg-surface2 rounded-sm"
                  title="Download File"
                >
                  <Download className="w-3.5 h-3.5 text-text-muted hover:text-white" />
                </button>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">trip_dispatch_delay_audit_q1.pdf</p>
                  <span className="text-[10px] text-text-muted">Generated by ashish.ops | 1.8 MB</span>
                </div>
                <button 
                  onClick={() => toast.success('Downloaded historical report')}
                  className="p-1.5 border border-border hover:bg-bg-surface2 rounded-sm"
                  title="Download File"
                >
                  <Download className="w-3.5 h-3.5 text-text-muted hover:text-white" />
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}
