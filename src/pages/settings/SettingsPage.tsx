import { useState } from 'react'
import { 
  Settings, 
  UserCog, 
  GitBranch, 
  Plug, 
  ShieldCheck, 
  Save, 
  RefreshCw,
  Bell,
  Coins,
  ShieldAlert
} from 'lucide-react'
import { toast } from 'sonner'
import { Link } from 'react-router-dom'
import PageHeader from '@/components/shared/PageHeader'

export default function SettingsPage() {
  const [workspaceName, setWorkspaceName] = useState('FleetSmart Logistics India')
  const [currency, setCurrency] = useState('INR')
  const [timezone, setTimezone] = useState('IST (UTC+05:30)')
  const [pilferageAlert, setPilferageAlert] = useState(true)
  const [expiryAlert, setExpiryAlert] = useState(true)
  const [expiryDays, setExpiryDays] = useState(30)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Workspace settings updated successfully!')
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader 
          title="System Settings" 
          subtitle="Configure default system preferences, regional settings, automated threshold alerts, and workspace parameters" 
        />
      </div>

      {/* Main Workspace Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Side Links */}
        <div className="w-full lg:w-64 border-r border-border p-4 flex flex-col gap-2 overflow-y-auto flex-shrink-0 bg-bg-surface">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider mb-2">Settings Sections</p>
          
          <Link 
            to="/settings"
            className="flex items-center gap-2.5 px-3 py-2 rounded-sm text-xs bg-white text-black font-semibold"
          >
            <Settings className="w-4 h-4" /> Workspace Configuration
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
            className="flex items-center gap-2.5 px-3 py-2 rounded-sm text-xs text-text-primary hover:bg-white/5 transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-text-muted" /> Security Audit Trail
          </Link>
        </div>

        {/* Right Side Config Panels */}
        <div className="flex-1 overflow-y-auto p-6 max-w-2xl mx-auto w-full">
          <form onSubmit={handleSave} className="space-y-6">
            
            {/* Section 1: Workspace Metadata */}
            <div className="bg-bg-surface border border-border rounded-md p-4 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-text-primary border-b border-border/40 pb-2">
                Workspace Metadata
              </h3>
              
              <div className="space-y-2">
                <label className="text-[10px] text-text-muted uppercase font-bold tracking-wider block">Workspace Name</label>
                <input
                  type="text"
                  value={workspaceName}
                  onChange={e => setWorkspaceName(e.target.value)}
                  className="w-full bg-black border border-border rounded-sm py-2 px-3 text-xs text-white focus:outline-none focus:border-border-accent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-text-muted uppercase font-bold tracking-wider block">Base Currency</label>
                  <select
                    value={currency}
                    onChange={e => setCurrency(e.target.value)}
                    className="w-full bg-black border border-border rounded-sm py-2 px-2 text-xs text-white focus:outline-none"
                  >
                    <option value="INR">Indian Rupee (₹)</option>
                    <option value="USD">US Dollar ($)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-text-muted uppercase font-bold tracking-wider block">Local Timezone</label>
                  <select
                    value={timezone}
                    onChange={e => setTimezone(e.target.value)}
                    className="w-full bg-black border border-border rounded-sm py-2 px-2 text-xs text-white focus:outline-none"
                  >
                    <option value="IST (UTC+05:30)">Kolkata, Chennai (IST)</option>
                    <option value="UTC">Coordinated Universal Time (UTC)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2: Automated Alert Policies */}
            <div className="bg-bg-surface border border-border rounded-md p-4 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-text-primary border-b border-border/40 pb-2">
                Threshold Alert Policies
              </h3>

              {/* Fuel alert */}
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-text-muted" /> Fuel Pilferage Detections
                  </p>
                  <p className="text-[10px] text-text-muted">Trigger immediate alert warnings if diesel volume drop exceeds 5%</p>
                </div>
                <input
                  type="checkbox"
                  checked={pilferageAlert}
                  onChange={e => setPilferageAlert(e.target.checked)}
                  className="accent-white cursor-pointer h-4 w-4 bg-black border border-border rounded-sm"
                />
              </div>

              {/* Expiry alerts */}
              <div className="flex items-center justify-between border-t border-border/40 pt-4">
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5 text-text-muted" /> Expiration Reminders
                  </p>
                  <p className="text-[10px] text-text-muted">Trigger alerts for expiring permits, fitness certs, insurances</p>
                </div>
                <input
                  type="checkbox"
                  checked={expiryAlert}
                  onChange={e => setExpiryAlert(e.target.checked)}
                  className="accent-white cursor-pointer h-4 w-4 bg-black border border-border rounded-sm"
                />
              </div>

              {expiryAlert && (
                <div className="space-y-2 border-t border-border/40 pt-4">
                  <label className="text-[10px] text-text-muted uppercase font-bold tracking-wider block">Warning Horizon (Days)</label>
                  <input
                    type="number"
                    value={expiryDays}
                    onChange={e => setExpiryDays(Number(e.target.value))}
                    className="w-full bg-black border border-border rounded-sm py-2 px-3 text-xs text-white focus:outline-none"
                  />
                  <p className="text-[9px] text-text-muted">Reminders will list documents expiring within this timeframe.</p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="w-full sm:w-auto px-5 py-2.5 bg-white text-black hover:bg-zinc-200 text-xs font-bold rounded-sm transition-colors flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" /> Save Workspace Configuration
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  )
}
