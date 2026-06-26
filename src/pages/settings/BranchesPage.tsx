import { useState } from 'react'
import { 
  Settings, 
  UserCog, 
  GitBranch, 
  Plug, 
  ShieldCheck, 
  Plus, 
  MapPin, 
  Phone, 
  Truck, 
  User,
  Search,
  MoreVertical
} from 'lucide-react'
import { toast } from 'sonner'
import { Link } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'

interface OfficeBranch {
  id: string
  name: string
  location: string
  manager: string
  phone: string
  fleetSize: number
  status: 'active' | 'inactive'
}

const INITIAL_BRANCHES: OfficeBranch[] = [
  { id: 'br-1', name: 'Pune Headquarters', location: 'Chakan Industrial Area, Pune', manager: 'Anand Kulkarni', phone: '+91 98220 44556', fleetSize: 24, status: 'active' },
  { id: 'br-2', name: 'Delhi NCR Hub', location: 'Sanjay Gandhi Transport Nagar, Delhi', manager: 'Suresh Prasad', phone: '+91 99110 22334', fleetSize: 12, status: 'active' },
  { id: 'br-3', name: 'Bengaluru Depot', location: 'Nelamangala Highway, Bangalore', manager: 'K. R. Rao', phone: '+91 90044 11223', fleetSize: 15, status: 'active' },
  { id: 'br-4', name: 'Kolkata Branch', location: 'Dankuni Expressway, Kolkata', manager: 'Subrata Dey', phone: '+91 94330 66778', fleetSize: 8, status: 'active' }
]

export default function BranchesPage() {
  const [branches, setBranches] = useState<OfficeBranch[]>(INITIAL_BRANCHES)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredBranches = branches.filter(b => 
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAdd = () => {
    toast.success('Depot profile creation initiated!')
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader 
          title="Branch Offices & Depots" 
          subtitle="Manage corporate depot locations, assign station managers, track local truck asset sizes, and contact details" 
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
            className="flex items-center gap-2.5 px-3 py-2 rounded-sm text-xs bg-white text-black font-semibold"
          >
            <GitBranch className="w-4 h-4" /> Branches
          </Link>
          <Link 
            to="/settings/integrations"
            className="flex items-center gap-2.5 px-3 py-2 rounded-sm text-xs text-text-primary hover:bg-white/5 transition-colors"
          >
            <Plug className="w-4 h-4 text-text-muted" /> API Integrations
          </Link>
          <Link 
            to="/settings/audit-logs"
            className="flex items-center gap-2.5 px-3 py-2 rounded-sm text-xs text-text-primary hover:bg-white/5 transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-text-muted" /> Security Audit Trail
          </Link>
        </div>

        {/* Right Side Settings Panel */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          
          <div className="flex items-center justify-between gap-3 flex-shrink-0">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search branches or depots..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-bg-surface border border-border rounded-sm py-2 pl-9 pr-4 text-xs text-white placeholder-text-muted focus:outline-none focus:border-border-accent"
              />
            </div>
            
            <button
              onClick={handleAdd}
              className="px-3 py-1.5 bg-white text-black hover:bg-zinc-200 text-xs font-semibold rounded-sm flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" /> Add Branch
            </button>
          </div>

          {/* Branches Grid */}
          {filteredBranches.length === 0 ? (
            <div className="bg-bg-surface border border-border rounded-md p-10 text-center flex flex-col items-center justify-center gap-3">
              <GitBranch className="w-10 h-10 text-text-muted" />
              <p className="text-sm font-semibold text-white">No Branches Registered</p>
              <p className="text-xs text-text-muted">Create a branch profile to manage decentralized truck depots.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredBranches.map(branch => (
                <div 
                  key={branch.id} 
                  className="bg-bg-surface border border-border hover:border-white/10 rounded-md p-4 flex flex-col gap-3 shadow-card transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">{branch.name}</h4>
                      <span className="text-[10px] text-text-muted flex items-center gap-1 mt-1.5">
                        <MapPin className="w-3.5 h-3.5" /> {branch.location}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 text-[9px] font-bold uppercase rounded-full border bg-success/10 text-success border-success/20">
                      {branch.status}
                    </span>
                  </div>

                  <div className="border-t border-border/40 pt-3 grid grid-cols-2 gap-2 text-xs">
                    <div className="space-y-1">
                      <p className="text-[9px] uppercase font-bold text-text-muted">Depot Manager</p>
                      <p className="text-white font-semibold flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-text-muted" /> {branch.manager}
                      </p>
                      <p className="text-[10px] text-text-muted font-mono">{branch.phone}</p>
                    </div>
                    <div className="space-y-1 text-right">
                      <p className="text-[9px] uppercase font-bold text-text-muted text-right">Depot Fleet</p>
                      <p className="text-white font-bold flex items-center justify-end gap-1">
                        <Truck className="w-3.5 h-3.5 text-text-muted" /> {branch.fleetSize} Trucks
                      </p>
                      <span className="text-[10px] text-text-muted">Stationed Units</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-1">
                    <button 
                      onClick={() => toast.info(`Editing branch details: ${branch.name}`)}
                      className="flex-1 py-1.5 border border-border hover:bg-bg-surface2 text-white text-[10px] font-bold rounded-sm transition-colors"
                    >
                      Edit Info
                    </button>
                    <button 
                      onClick={() => toast.info('Loading geographic live maps for this branch')}
                      className="px-3 py-1.5 bg-bg-surface2 hover:bg-bg-surface3 border border-border text-white text-[10px] font-bold rounded-sm transition-colors"
                    >
                      Depot Map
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
