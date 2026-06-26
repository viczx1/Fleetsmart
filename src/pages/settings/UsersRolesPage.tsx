import { useState } from 'react'
import { 
  Settings, 
  UserCog, 
  GitBranch, 
  Plug, 
  ShieldCheck, 
  UserPlus, 
  CheckCircle, 
  Shield, 
  Search,
  MoreVertical,
  Mail
} from 'lucide-react'
import { toast } from 'sonner'
import { Link } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'

interface SystemUser {
  id: string
  name: string
  email: string
  role: 'Administrator' | 'Dispatcher' | 'Accountant'
  status: 'active' | 'inactive'
  lastLogin: string
}

const INITIAL_USERS: SystemUser[] = [
  { id: 'usr-1', name: 'Ashish Sharma', email: 'ashish.ops@fleetsmart.com', role: 'Administrator', status: 'active', lastLogin: '2 mins ago' },
  { id: 'usr-2', name: 'Neha Gupta', email: 'neha.acct@fleetsmart.com', role: 'Accountant', status: 'active', lastLogin: '1 hour ago' },
  { id: 'usr-3', name: 'Vikram Singh', email: 'vikram.disp@fleetsmart.com', role: 'Dispatcher', status: 'active', lastLogin: '23 mins ago' },
  { id: 'usr-4', name: 'Priya Patel', email: 'priya.ops@fleetsmart.com', role: 'Dispatcher', status: 'inactive', lastLogin: '3 days ago' }
]

export default function UsersRolesPage() {
  const [users, setUsers] = useState<SystemUser[]>(INITIAL_USERS)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleDeactivate = (id: string, name: string) => {
    toast.success(`User ${name} status toggled!`)
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        return { ...u, status: u.status === 'active' ? 'inactive' : 'active' }
      }
      return u
    }))
  }

  const handleInvite = () => {
    toast.success('User invite sent!', {
      description: 'An invitation email was sent to the team member.'
    })
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader 
          title="Users & Roles Settings" 
          subtitle="Manage operator team directory profiles, customize system roles, and assign security clearance permissions" 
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
            className="flex items-center gap-2.5 px-3 py-2 rounded-sm text-xs bg-white text-black font-semibold"
          >
            <UserCog className="w-4 h-4" /> Users & Roles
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
                placeholder="Search team members..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-bg-surface border border-border rounded-sm py-2 pl-9 pr-4 text-xs text-white placeholder-text-muted focus:outline-none focus:border-border-accent"
              />
            </div>
            
            <button
              onClick={handleInvite}
              className="px-3 py-1.5 bg-white text-black hover:bg-zinc-200 text-xs font-semibold rounded-sm flex items-center gap-1.5 transition-colors"
            >
              <UserPlus className="w-4 h-4" /> Invite Member
            </button>
          </div>

          {/* Directory Table */}
          <div className="border border-border rounded-md overflow-hidden bg-bg-surface shadow-card flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-black text-[10px] uppercase font-bold text-text-muted tracking-wider">
                  <th className="p-3">Team Member</th>
                  <th className="p-3">System Role</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Last Logged</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-xs">
                {filteredUsers.map(user => (
                  <tr key={user.id} className="hover:bg-white/[0.01] transition-colors">
                    
                    <td className="p-3">
                      <div className="font-semibold text-white">{user.name}</div>
                      <div className="text-[10px] text-text-muted font-mono flex items-center gap-1 mt-0.5">
                        <Mail className="w-3.5 h-3.5" /> {user.email}
                      </div>
                    </td>

                    <td className="p-3">
                      <span className="flex items-center gap-1.5 text-white font-medium">
                        <Shield className="w-3.5 h-3.5 text-text-muted" />
                        {user.role}
                      </span>
                    </td>

                    <td className="p-3">
                      <span className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded-full border ${
                        user.status === 'active' 
                          ? 'bg-success/10 text-success border-success/20' 
                          : 'bg-zinc-800 text-zinc-500 border-zinc-700'
                      }`}>
                        {user.status}
                      </span>
                    </td>

                    <td className="p-3 text-text-muted">
                      {user.lastLogin}
                    </td>

                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleDeactivate(user.id, user.name)}
                          className={`px-2.5 py-1.5 border border-border rounded-sm text-[10px] font-medium transition-colors ${
                            user.status === 'active' 
                              ? 'text-danger hover:bg-danger/10 hover:border-danger/20' 
                              : 'text-success hover:bg-success/10 hover:border-success/20'
                          }`}
                        >
                          {user.status === 'active' ? 'Deactivate' : 'Activate'}
                        </button>
                        <button 
                          onClick={() => toast.info(`Permissions drawer opened for ${user.name}`)}
                          className="px-2 py-1.5 bg-bg-surface2 hover:bg-bg-surface3 border border-border rounded-sm text-[10px] text-white"
                        >
                          Permissions
                        </button>
                      </div>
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
