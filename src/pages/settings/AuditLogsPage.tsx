import { useState, useMemo } from 'react'
import { 
  Settings, 
  UserCog, 
  GitBranch, 
  Plug, 
  ShieldCheck, 
  Search, 
  Download, 
  Calendar, 
  Activity,
  Terminal,
  RefreshCw
} from 'lucide-react'
import { toast } from 'sonner'
import { Link } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'

interface AuditLog {
  id: string
  timestamp: string
  operator: string
  action: string
  ip: string
  module: 'operations' | 'billing' | 'finance' | 'compliance' | 'security'
}

const INITIAL_LOGS: AuditLog[] = [
  { id: 'log-901', timestamp: '2026-06-26 14:02:11', operator: 'ashish.ops', action: 'Created new trip deployment (LR-2344)', ip: '192.168.2.14', module: 'operations' },
  { id: 'log-902', timestamp: '2026-06-26 13:58:45', operator: 'neha.acct', action: 'Approved and finalized outstanding payment voucher (PAY-77102)', ip: '192.168.2.32', module: 'finance' },
  { id: 'log-903', timestamp: '2026-06-26 12:14:02', operator: 'ashish.ops', action: 'Initiated online permit renewal request for KA51AA9999', ip: '192.168.2.14', module: 'compliance' },
  { id: 'log-904', timestamp: '2026-06-26 10:45:18', operator: 'neha.acct', action: 'Sent outstanding collection invoice ledger to Tata Motors Ltd', ip: '192.168.2.32', module: 'billing' },
  { id: 'log-905', timestamp: '2026-06-25 17:33:55', operator: 'system', action: 'Auto-sync completed for Vahan government databases', ip: '127.0.0.1', module: 'compliance' },
  { id: 'log-906', timestamp: '2026-06-25 09:12:08', operator: 'admin', action: 'Modified system alert warnings threshold parameter', ip: '192.168.1.1', module: 'security' }
]

export default function AuditLogsPage() {
  const [logs, setLogs] = useState<AuditLog[]>(INITIAL_LOGS)
  const [searchQuery, setSearchQuery] = useState('')
  const [moduleFilter, setModuleFilter] = useState<string>('all')

  const filteredLogs = useMemo(() => {
    return logs.filter(l => {
      const matchesSearch = 
        l.operator.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.ip.includes(searchQuery)
      
      const matchesModule = moduleFilter === 'all' || l.module === moduleFilter
      return matchesSearch && matchesModule
    })
  }, [logs, searchQuery, moduleFilter])

  const handleExport = () => {
    toast.success('Security logs exported successfully', {
      description: 'Downloaded file: security_audit_logs_jun2026.csv'
    })
  }

  const getModuleBadge = (mod: string) => {
    switch(mod) {
      case 'operations': return 'bg-blue-950/40 text-blue-400 border-blue-900/30'
      case 'billing': return 'bg-purple-950/40 text-purple-400 border-purple-900/30'
      case 'finance': return 'bg-emerald-950/40 text-emerald-400 border-emerald-900/30'
      case 'compliance': return 'bg-amber-950/40 text-warning border-warning/20'
      default: return 'bg-zinc-800 text-zinc-400 border-zinc-700'
    }
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader 
          title="Security Audit Trail" 
          subtitle="Chronological log history of user modifications, billing adjustments, and security status operations" 
        />
        <div className="flex items-center gap-2">
          <button 
            onClick={() => toast.info('Refreshed system logs')}
            className="p-2 border border-border text-text-muted hover:text-white rounded-sm hover:bg-bg-surface2 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={handleExport}
            className="px-3 py-1.5 bg-white text-black hover:bg-zinc-200 text-xs font-semibold rounded-sm transition-all flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            Export Audit Logs
          </button>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Side Links */}
        <div className="w-full lg:w-64 border-r border-border p-4 flex flex-col gap-2 overflow-y-auto flex-shrink-0 bg-bg-surface">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider mb-2">Settings Sections</p>
          
          <Link 
            to="/settings"
            className="flex items-center gap-2.5 px-3 py-2 rounded-sm text-xs text-text-primary hover:bg-white/5 transition-colors"
          >
            <Settings className="w-4 h-4 text-text-muted" /> Workspace Configuration
          </Link>
          <Link 
            to="/settings/users"
            className="flex items-center gap-2.5 px-3 py-2 rounded-sm text-xs text-text-primary hover:bg-white/5 transition-colors"
          >
            <UserCog className="w-4 h-4 text-text-muted" /> Users & Roles
          </Link>
          <Link 
            to="/settings/branches"
            className="flex items-center gap-2.5 px-3 py-2 rounded-sm text-xs text-text-primary hover:bg-white/5 transition-colors"
          >
            <GitBranch className="w-4 h-4 text-text-muted" /> Branches
          </Link>
          <Link 
            to="/settings/integrations"
            className="flex items-center gap-2.5 px-3 py-2 rounded-sm text-xs text-text-primary hover:bg-white/5 transition-colors"
          >
            <Plug className="w-4 h-4 text-text-muted" /> API Integrations
          </Link>
          <Link 
            to="/settings/audit-logs"
            className="flex items-center gap-2.5 px-3 py-2 rounded-sm text-xs bg-white text-black font-semibold"
          >
            <ShieldCheck className="w-4 h-4" /> Security Audit Trail
          </Link>
        </div>

        {/* Right Side Settings Panel */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          
          <div className="flex flex-col sm:flex-row items-center gap-3 flex-shrink-0">
            {/* Search */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search logs by operator, action description, IP address..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-bg-surface border border-border rounded-sm py-2 pl-9 pr-4 text-xs text-white placeholder-text-muted focus:outline-none focus:border-border-accent"
              />
            </div>
            
            {/* Module Filter */}
            <select
              value={moduleFilter}
              onChange={e => setModuleFilter(e.target.value)}
              className="bg-black border border-border rounded-sm py-2 px-3 text-xs text-white focus:outline-none w-full sm:w-auto"
            >
              <option value="all">All Modules</option>
              <option value="operations">Operations Logs</option>
              <option value="billing">Billing Audits</option>
              <option value="finance">Finance Logs</option>
              <option value="compliance">Compliance Actions</option>
              <option value="security">Security Policy</option>
            </select>
          </div>

          {/* Table Directory */}
          <div className="border border-border rounded-md overflow-hidden bg-bg-surface shadow-card flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-black text-[10px] uppercase font-bold text-text-muted tracking-wider">
                  <th className="p-3">Log Timestamp</th>
                  <th className="p-3">User Operator</th>
                  <th className="p-3">Activity Description</th>
                  <th className="p-3">IP Address</th>
                  <th className="p-3 text-center">Module</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-xs">
                {filteredLogs.map(log => (
                  <tr key={log.id} className="hover:bg-white/[0.01] transition-colors font-mono">
                    
                    <td className="p-3 text-text-muted">
                      {log.timestamp}
                    </td>

                    <td className="p-3 font-semibold text-white">
                      {log.operator}
                    </td>

                    <td className="p-3 text-white font-sans text-xs">
                      {log.action}
                    </td>

                    <td className="p-3 text-text-muted">
                      {log.ip}
                    </td>

                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded-sm border ${getModuleBadge(log.module)}`}>
                        {log.module}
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
