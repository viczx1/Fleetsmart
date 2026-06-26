import { useState, useMemo } from 'react'
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  Plus, 
  Download, 
  ExternalLink,
  ShieldCheck,
  FileText,
  Filter
} from 'lucide-react'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'
import type { ComplianceAlert, ComplianceDocType, ComplianceSeverity } from '@/types'

// Mock Data representing upcoming expiries starting from mid-2026
const INITIAL_COMPLIANCE_ITEMS: (ComplianceAlert & { documentName: string; costEstimate?: string })[] = [
  {
    id: 'comp-101',
    registration: 'KA51AA9999',
    vehicleId: 't1',
    docType: 'permit',
    documentName: 'National Permit (NP)',
    expiryDate: '2026-06-29',
    daysLeft: 3,
    severity: 'critical',
    costEstimate: '₹15,000'
  },
  {
    id: 'comp-102',
    registration: 'MH12QW1234',
    vehicleId: 't2',
    docType: 'fitness',
    documentName: 'Fitness Certificate (FC)',
    expiryDate: '2026-07-02',
    daysLeft: 6,
    severity: 'critical',
    costEstimate: '₹8,500'
  },
  {
    id: 'comp-103',
    registration: 'DL01XX5555',
    vehicleId: 't3',
    docType: 'insurance',
    documentName: 'Comprehensive Third-Party Insurance',
    expiryDate: '2026-07-11',
    daysLeft: 15,
    severity: 'warning',
    costEstimate: '₹48,000'
  },
  {
    id: 'comp-104',
    registration: 'HR55Z8888',
    vehicleId: 't4',
    docType: 'puc',
    documentName: 'Pollution Under Control (PUC)',
    expiryDate: '2026-07-18',
    daysLeft: 22,
    severity: 'warning',
    costEstimate: '₹350'
  },
  {
    id: 'comp-105',
    driverName: 'Rajesh Kumar',
    driverId: 'd1',
    docType: 'dl',
    documentName: 'Heavy Motor Vehicle (HMV) License',
    expiryDate: '2026-07-24',
    daysLeft: 28,
    severity: 'warning',
    costEstimate: '₹1,200'
  },
  {
    id: 'comp-106',
    registration: 'UP16T4321',
    vehicleId: 't5',
    docType: 'rc',
    documentName: 'Registration Certificate (RC) Renewal',
    expiryDate: '2026-08-10',
    daysLeft: 45,
    severity: 'info',
    costEstimate: '₹5,000'
  },
  {
    id: 'comp-107',
    driverName: 'Satnam Singh',
    driverId: 'd2',
    docType: 'medical',
    documentName: 'Driver Medical fitness Certificate',
    expiryDate: '2026-08-15',
    daysLeft: 50,
    severity: 'info',
    costEstimate: '₹500'
  },
  {
    id: 'comp-108',
    registration: 'GJ01ZZ7777',
    vehicleId: 't6',
    docType: 'permit',
    documentName: 'State Carrier Permit',
    expiryDate: '2026-09-24',
    daysLeft: 90,
    severity: 'info',
    costEstimate: '₹6,000'
  }
]

export default function ComplianceCalendarPage() {
  const [items, setItems] = useState(INITIAL_COMPLIANCE_ITEMS)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSeverity, setSelectedSeverity] = useState<'all' | 'critical' | 'warning' | 'info'>('all')
  const [selectedDocType, setSelectedDocType] = useState<string>('all')
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  
  // Hardcoded June 2026 calendar view
  const currentMonthYear = 'June 2026'
  const firstDayOffset = 0 // June 1st, 2026 is Monday. Monday-indexed: 0 offset.
  const totalDaysInMonth = 30

  // Count metrics
  const metrics = useMemo(() => {
    return {
      total: items.length,
      critical: items.filter(i => i.severity === 'critical').length,
      warning: items.filter(i => i.severity === 'warning').length,
      info: items.filter(i => i.severity === 'info').length,
    }
  }, [items])

  // Filtered items
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // Search
      const searchMatch = 
        (item.registration?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
        (item.driverName?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
        (item.documentName.toLowerCase()).includes(searchQuery.toLowerCase())
      
      // Severity
      const severityMatch = selectedSeverity === 'all' || item.severity === selectedSeverity
      
      // DocType
      const docTypeMatch = selectedDocType === 'all' || item.docType === selectedDocType

      // Date match
      const dateMatch = !selectedDate || item.expiryDate === selectedDate

      return searchMatch && severityMatch && docTypeMatch && dateMatch
    })
  }, [items, searchQuery, selectedSeverity, selectedDocType, selectedDate])

  // Maps calendar days to check for expiries
  const getDayExpiries = (dayNumber: number) => {
    const formattedDate = `2026-06-${dayNumber.toString().padStart(2, '0')}`
    return items.filter(item => item.expiryDate === formattedDate)
  }

  const handleRenew = (id: string, name: string) => {
    toast.success(`Renewal request submitted for: ${name}`, {
      description: `Task ID: ${id}. Government portal synchronization in progress.`
    })
    
    // Simulating status change after renewal request
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          severity: 'info',
          daysLeft: item.daysLeft + 365,
          expiryDate: new Date(new Date(item.expiryDate).setFullYear(new Date(item.expiryDate).getFullYear() + 1))
            .toISOString()
            .split('T')[0]
        }
      }
      return item
    }))
  }

  const getDocTypeBadge = (type: ComplianceDocType) => {
    switch (type) {
      case 'permit': return 'bg-blue-950/40 text-blue-400 border-blue-900/30'
      case 'fitness': return 'bg-purple-950/40 text-purple-400 border-purple-900/30'
      case 'insurance': return 'bg-cyan-950/40 text-cyan-400 border-cyan-900/30'
      case 'puc': return 'bg-emerald-950/40 text-emerald-400 border-emerald-900/30'
      case 'dl': return 'bg-amber-950/40 text-amber-400 border-amber-900/30'
      case 'medical': return 'bg-pink-950/40 text-pink-400 border-pink-900/30'
      default: return 'bg-zinc-800 text-zinc-300 border-zinc-700'
    }
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader 
          title="Compliance Calendar" 
          subtitle="Track and renew regulatory documents, fitness certificates, permits, and driver compliance" 
        />
        <button 
          onClick={() => toast.info('Integration with Parivahan Vahan/Sarathi APIs is active')}
          className="px-3 py-1.5 bg-bg-surface border border-border text-xs text-text-primary rounded-sm hover:bg-bg-surface2 transition-all flex items-center gap-1.5 font-medium"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          Vahan Portal Link
        </button>
      </div>

      {/* Overview Stats Bar */}
      <div className="grid grid-cols-4 border-b border-border divide-x divide-border bg-bg-surface text-center flex-shrink-0">
        <div className="p-3">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">All Reminders</p>
          <p className="text-xl font-semibold mt-1 text-white">{metrics.total}</p>
        </div>
        <div className="p-3">
          <p className="text-[10px] text-danger uppercase font-bold tracking-wider flex items-center justify-center gap-1">
            <AlertTriangle className="w-3 h-3" /> Critical (&lt;7 days)
          </p>
          <p className="text-xl font-semibold mt-1 text-danger">{metrics.critical}</p>
        </div>
        <div className="p-3">
          <p className="text-[10px] text-warning uppercase font-bold tracking-wider flex items-center justify-center gap-1">
            <Clock className="w-3 h-3" /> Warning (&lt;30 days)
          </p>
          <p className="text-xl font-semibold mt-1 text-warning">{metrics.warning}</p>
        </div>
        <div className="p-3">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Upcoming (&gt;30 days)</p>
          <p className="text-xl font-semibold mt-1 text-zinc-400">{metrics.info}</p>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Panel: Calendar Grid & Quick Filters */}
        <div className="w-full lg:w-[420px] border-r border-border p-4 flex flex-col gap-4 overflow-y-auto flex-shrink-0">
          
          {/* Filters Area */}
          <div className="space-y-3 bg-bg-surface p-3 border border-border rounded-md">
            <div className="flex items-center justify-between text-xs border-b border-border pb-2">
              <span className="font-semibold text-white flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5" /> Filtering & Query
              </span>
              {(selectedDocType !== 'all' || selectedSeverity !== 'all' || searchQuery || selectedDate) && (
                <button 
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedSeverity('all')
                    setSelectedDocType('all')
                    setSelectedDate(null)
                    toast.info('Filters cleared')
                  }}
                  className="text-[10px] text-text-muted hover:text-white underline cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Text Search */}
            <div className="relative">
              <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-text-muted" />
              <input
                type="text"
                placeholder="Search Truck reg / Driver / Doc..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-black border border-border rounded-sm py-1.5 pl-8 pr-3 text-xs text-white placeholder-text-muted focus:outline-none focus:border-border-accent"
              />
            </div>

            {/* Severity filter row */}
            <div className="flex gap-1">
              {(['all', 'critical', 'warning', 'info'] as const).map(sev => (
                <button
                  key={sev}
                  onClick={() => setSelectedSeverity(sev)}
                  className={`flex-1 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm border transition-colors ${
                    selectedSeverity === sev 
                      ? 'bg-white text-black border-white' 
                      : 'bg-black text-text-muted border-border hover:text-white'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>

            {/* Doc Type Selector */}
            <div className="space-y-1">
              <label className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Document Type</label>
              <select
                value={selectedDocType}
                onChange={e => setSelectedDocType(e.target.value)}
                className="w-full bg-black border border-border rounded-sm py-1.5 px-2 text-xs text-white focus:outline-none"
              >
                <option value="all">All Documents</option>
                <option value="permit">Permits</option>
                <option value="fitness">Fitness Certificate</option>
                <option value="insurance">Insurance Policies</option>
                <option value="puc">PUC Pollution Certs</option>
                <option value="dl">Driver Licenses</option>
                <option value="medical">Driver Medicals</option>
                <option value="rc">Registration (RC)</option>
              </select>
            </div>
          </div>

          {/* Calendar Month Card */}
          <div className="bg-bg-surface border border-border rounded-md p-3">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                <CalendarIcon className="w-4 h-4 text-text-muted" />
                {currentMonthYear}
              </span>
              <div className="flex items-center gap-1">
                <button className="p-1 hover:bg-bg-surface2 rounded-sm text-text-muted hover:text-white">
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button className="p-1 hover:bg-bg-surface2 rounded-sm text-text-muted hover:text-white">
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Calendar grid headers */}
            <div className="grid grid-cols-7 gap-1 text-center mb-1 text-[9px] uppercase tracking-wider font-bold text-text-muted">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1">
              {/* Day slots */}
              {Array.from({ length: totalDaysInMonth }).map((_, idx) => {
                const dayNumber = idx + 1
                const dateStr = `2026-06-${dayNumber.toString().padStart(2, '0')}`
                const dayExpiries = getDayExpiries(dayNumber)
                const isSelected = selectedDate === dateStr
                
                // Determine severity of dots
                const hasCritical = dayExpiries.some(e => e.severity === 'critical')
                const hasWarning = dayExpiries.some(e => e.severity === 'warning')
                const hasInfo = dayExpiries.some(e => e.severity === 'info')

                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedDate(selectedDate === dateStr ? null : dateStr)}
                    className={`h-10 border rounded-sm flex flex-col justify-between p-1 transition-all ${
                      isSelected
                        ? 'border-white bg-white/5'
                        : 'border-border hover:border-border-accent bg-black hover:bg-bg-surface2'
                    }`}
                  >
                    <span className={`text-[10px] font-bold leading-none ${isSelected ? 'text-white' : 'text-text-muted'}`}>
                      {dayNumber}
                    </span>
                    {dayExpiries.length > 0 && (
                      <div className="flex gap-0.5 justify-center w-full mt-1">
                        {hasCritical && <span className="w-1.5 h-1.5 rounded-full bg-danger"></span>}
                        {hasWarning && <span className="w-1.5 h-1.5 rounded-full bg-warning"></span>}
                        {hasInfo && <span className="w-1.5 h-1.5 rounded-full bg-info"></span>}
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
            
            {selectedDate && (
              <div className="mt-3 flex items-center justify-between text-[10px] text-white bg-white/5 p-2 rounded-sm border border-white/10">
                <span>Filtering date: <strong className="font-mono">{selectedDate}</strong></span>
                <button 
                  onClick={() => setSelectedDate(null)} 
                  className="text-text-muted hover:text-white underline"
                >
                  Show all dates
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: Scrollable Chronological Expiries List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-2 flex-shrink-0">
            <h3 className="text-xs font-bold uppercase tracking-wider text-text-primary">
              Upcoming Expiration Agenda ({filteredItems.length})
            </h3>
            <button 
              onClick={() => toast.success('Compliance audit CSV report compiled.')}
              className="text-[10px] text-text-muted hover:text-white flex items-center gap-1 hover:underline"
            >
              <Download className="w-3.5 h-3.5" /> Export Compliance Audit
            </button>
          </div>

          {filteredItems.length === 0 ? (
            <div className="bg-bg-surface border border-border rounded-md p-10 text-center flex flex-col items-center justify-center gap-3">
              <ShieldCheck className="w-10 h-10 text-success/60" />
              <p className="text-sm font-semibold text-white">Compliance Grid Clear</p>
              <p className="text-xs text-text-muted">No documents expiring under current filter parameters.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredItems.map(item => (
                <div
                  key={item.id}
                  className={`bg-bg-surface border rounded-md p-4 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all border-l-4 ${
                    item.severity === 'critical'
                      ? 'border-danger/60 border-l-danger'
                      : item.severity === 'warning'
                      ? 'border-warning/60 border-l-warning'
                      : 'border-border border-l-zinc-500'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-sm border flex items-center justify-center flex-shrink-0 mt-0.5 ${getDocTypeBadge(item.docType)}`}>
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center flex-wrap gap-2">
                        <h4 className="text-sm font-semibold text-white">{item.documentName}</h4>
                        <span className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded-sm border ${getDocTypeBadge(item.docType)}`}>
                          {item.docType}
                        </span>
                        <span className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded-full ${
                          item.severity === 'critical'
                            ? 'bg-danger/10 text-danger border border-danger/20'
                            : item.severity === 'warning'
                            ? 'bg-warning/10 text-warning border border-warning/20'
                            : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                        }`}>
                          {item.severity}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-1 mt-2 text-xs text-text-muted">
                        <div>
                          Entity:{' '}
                          {item.registration ? (
                            <span className="font-mono font-bold text-white bg-black px-1.5 py-0.5 rounded border border-border">{item.registration}</span>
                          ) : (
                            <span className="font-semibold text-white">{item.driverName}</span>
                          )}
                        </div>
                        <div>
                          Expiry: <span className="font-mono text-white">{item.expiryDate}</span>
                        </div>
                        <div>
                          Due in:{' '}
                          <span className={`font-semibold ${
                            item.severity === 'critical'
                              ? 'text-danger'
                              : item.severity === 'warning'
                              ? 'text-warning'
                              : 'text-white'
                          }`}>
                            {item.daysLeft} days
                          </span>
                        </div>
                        {item.costEstimate && (
                          <div>
                            Renewal Cost: <span className="font-semibold text-white">{item.costEstimate}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleRenew(item.id, item.documentName)}
                      className="px-3.5 py-2 bg-white text-black hover:bg-zinc-200 text-xs font-semibold rounded-sm transition-colors"
                    >
                      Renew Online
                    </button>
                    <button
                      onClick={() => toast.info(`Document uploader opened for ${item.id}`)}
                      className="p-2 border border-border text-text-primary hover:bg-bg-surface2 rounded-sm transition-colors text-xs flex items-center justify-center"
                      title="Upload New Copy"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
