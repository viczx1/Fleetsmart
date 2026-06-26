import { useState } from 'react'
import { 
  Settings, 
  UserCog, 
  GitBranch, 
  Plug, 
  ShieldCheck, 
  ExternalLink,
  ShieldAlert,
  CheckCircle,
  ToggleLeft,
  ToggleRight,
  Shield
} from 'lucide-react'
import { toast } from 'sonner'
import { Link } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'

interface ApiIntegration {
  id: string
  name: string
  provider: string
  category: 'government' | 'telematics' | 'fuel' | 'tolls'
  status: 'connected' | 'error' | 'disconnected'
  lastSync: string
  active: boolean
}

const INITIAL_INTEGRATIONS: ApiIntegration[] = [
  { id: 'int-1', name: 'Parivahan Vahan API', provider: 'MORTH Govt of India', category: 'government', status: 'connected', lastSync: '10 mins ago', active: true },
  { id: 'int-2', name: 'FASTag NHAI Toll Portal', provider: 'NPCI / NHAI', category: 'tolls', status: 'connected', lastSync: '3 mins ago', active: true },
  { id: 'int-3', name: 'Eway Bill NIC Registry', provider: 'NIC / GST Portal', category: 'government', status: 'connected', lastSync: '1 hour ago', active: true },
  { id: 'int-4', name: 'HPCL Fuel Card System', provider: 'Hindustan Petroleum', category: 'fuel', status: 'connected', lastSync: '15 mins ago', active: true },
  { id: 'int-5', name: 'Wheelseye GPS Telematics', provider: 'Wheelseye Technology', category: 'telematics', status: 'connected', lastSync: '5 mins ago', active: true },
  { id: 'int-6', name: 'BPCL Fuel Card Services', provider: 'Bharat Petroleum', category: 'fuel', status: 'disconnected', lastSync: '3 days ago', active: false }
]

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<ApiIntegration[]>(INITIAL_INTEGRATIONS)

  const handleToggle = (id: string, name: string) => {
    toast.success(`Integration status toggled for ${name}`)
    setIntegrations(prev => prev.map(int => {
      if (int.id === id) {
        return { 
          ...int, 
          active: !int.active,
          status: int.active ? 'disconnected' : 'connected',
          lastSync: 'Just now'
        }
      }
      return int
    }))
  }

  const handleDiagnose = (id: string) => {
    toast.info(`Running API diagnostics for integration ID: ${id}`, {
      description: 'Requesting diagnostic logs from remote server endpoints.'
    })
    setTimeout(() => {
      toast.success('Connection handshake verified successfully!')
    }, 1200)
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader 
          title="API Integrations Hub" 
          subtitle="Configure webhooks and credentials for government registries (Vahan, NIC), GPS telematics, FASTag tolls, and fuel card providers" 
        />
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
            className="flex items-center gap-2.5 px-3 py-2 rounded-sm text-xs bg-white text-black font-semibold"
          >
            <Plug className="w-4 h-4" /> API Integrations
          </Link>
          <Link 
            to="/settings/audit-logs"
            className="flex items-center gap-2.5 px-3 py-2 rounded-sm text-xs text-text-primary hover:bg-white/5 transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-text-muted" /> Security Audit Trail
          </Link>
        </div>

        {/* Right Side Settings Panel */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {integrations.map(int => (
              <div 
                key={int.id} 
                className="bg-bg-surface border border-border hover:border-white/10 rounded-md p-4 flex flex-col justify-between gap-3 shadow-card transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">{int.name}</h4>
                    <p className="text-[10px] text-text-muted mt-0.5">Provider: {int.provider}</p>
                    <span className="text-[9px] font-bold uppercase px-1.5 py-0.2 rounded-sm bg-zinc-800 text-zinc-400 border border-zinc-700 mt-2 inline-block">
                      {int.category}
                    </span>
                  </div>

                  <button 
                    onClick={() => handleToggle(int.id, int.name)}
                    className="text-text-muted hover:text-white transition-colors"
                  >
                    {int.active ? (
                      <ToggleRight className="w-8 h-8 text-white" />
                    ) : (
                      <ToggleLeft className="w-8 h-8 text-text-muted" />
                    )}
                  </button>
                </div>

                <div className="border-t border-border/40 pt-3 flex items-center justify-between text-[10px] text-text-muted">
                  <span className="flex items-center gap-1">
                    <CheckCircle className={`w-3.5 h-3.5 ${
                      int.status === 'connected' ? 'text-success' : 'text-text-muted'
                    }`} />
                    Status: <strong className={int.status === 'connected' ? 'text-success' : 'text-text-muted'}>{int.status}</strong>
                  </span>
                  <span>Sync: {int.lastSync}</span>
                </div>

                <div className="flex items-center gap-2 mt-1">
                  <button 
                    onClick={() => toast.info(`Configuring keys for ${int.name}`)}
                    className="flex-1 py-1.5 border border-border hover:bg-bg-surface2 text-white text-[10px] font-bold rounded-sm transition-colors"
                  >
                    Configure API
                  </button>
                  <button 
                    onClick={() => handleDiagnose(int.id)}
                    className="px-3 py-1.5 bg-bg-surface2 hover:bg-bg-surface3 border border-border text-white text-[10px] font-bold rounded-sm transition-colors"
                  >
                    Diagnostics
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
