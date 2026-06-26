import { Bell, ChevronDown, Menu, Moon, Plus, Search } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { useUiStore } from '@/stores/uiStore'
import { useNotificationStore } from '@/stores/notificationStore'

const routeTitles: Record<string, { title: string; subtitle: string }> = {
  '/dashboard':               { title: 'Dashboard',           subtitle: 'Command center overview — SKT Transports Pvt Ltd' },
  '/live-tracking':           { title: 'Live Tracking',       subtitle: 'Real-time GPS fleet positions' },
  '/trips':                   { title: 'Trips',               subtitle: 'Manage all trip operations' },
  '/trips/new':               { title: 'Create Trip',         subtitle: '6-step trip creation wizard' },
  '/billing/invoices':        { title: 'Invoices',            subtitle: 'GST freight billing center' },
  '/billing/lorry-receipts':  { title: 'Lorry Receipts',      subtitle: 'LR / Bilty management' },
  '/billing/eway-bills':      { title: 'e-Way Bills',         subtitle: 'GSTN e-Way Bill generation' },
  '/drivers':                 { title: 'Drivers',             subtitle: 'Driver profiles and performance' },
  '/fleet':                   { title: 'Fleet',               subtitle: 'Truck status and profitability' },
  '/fuel':                    { title: 'Fuel Intelligence',   subtitle: 'Spend, efficiency & pilferage detection' },
  '/fuel/log':                { title: 'Fuel Log',            subtitle: 'Record fuel fill-ups' },
  '/fuel/pilferage-alerts':   { title: 'Pilferage Alerts',   subtitle: 'Detected fuel anomalies' },
  '/maintenance':             { title: 'Maintenance',         subtitle: 'Service schedules and repair history' },
  '/compliance':              { title: 'Compliance',          subtitle: 'Document renewals and deadlines' },
  '/compliance/documents':    { title: 'Documents',           subtitle: 'Vehicle and driver document vault' },
  '/compliance/alerts':       { title: 'Compliance Alerts',  subtitle: 'Active compliance issues' },
  '/finance/pnl':             { title: 'P&L Dashboard',       subtitle: 'Revenue, costs and profitability' },
  '/finance/receivables':     { title: 'Receivables',         subtitle: 'Outstanding invoices and aging' },
  '/finance/payments':        { title: 'Payments',            subtitle: 'Customer payment tracking' },
  '/finance/expenses':        { title: 'Expenses',            subtitle: 'Operational expense tracking' },
  '/finance/cashflow':        { title: 'Cash Flow',           subtitle: '30/60/90 day forecast' },
  '/customers':               { title: 'Customers',           subtitle: 'Consignors and client management' },
  '/ai-insights':             { title: 'AI Insights',         subtitle: 'Daily AI-generated fleet intelligence' },
  '/reports':                 { title: 'Reports & Analytics', subtitle: 'Export and analyse fleet data' },
  '/settings':                { title: 'Settings',            subtitle: 'System configuration' },
  '/settings/users':          { title: 'Users & Roles',       subtitle: 'Team members and permissions' },
  '/settings/branches':       { title: 'Branches',            subtitle: 'Multi-branch management' },
  '/settings/integrations':   { title: 'Integrations',        subtitle: 'GSTN, FASTag, Razorpay and more' },
  '/settings/audit-logs':     { title: 'Audit Logs',          subtitle: 'System activity history' },
}

export default function Topbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const toggleSidebar = useUiStore((s) => s.toggleSidebar)
  const activeBranch = useUiStore((s) => s.activeBranch)
  const setActiveBranch = useUiStore((s) => s.setActiveBranch)
  const unreadCount = useNotificationStore((s) => s.unreadCount)

  const pageInfo = routeTitles[location.pathname] ?? { title: 'FleetSmart', subtitle: 'Fleet Operating System' }

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-bg-surface border-b border-border flex-shrink-0 gap-3">
      {/* Left: hamburger + page title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={toggleSidebar}
          className="md:hidden w-8 h-8 flex items-center justify-center text-text-muted hover:text-text-heading rounded transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <h2 className="font-heading font-bold text-base text-text-heading leading-none truncate">{pageInfo.title}</h2>
          <p className="text-xs text-text-muted truncate hidden sm:block">{pageInfo.subtitle}</p>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Date display */}
        <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-bg-surface2 border border-border rounded-sm text-xs text-text-muted">
          <span className="text-brand font-medium">Today</span>
          <span>|</span>
          <span>21 May 2025</span>
        </div>

        {/* Branch selector */}
        <div className="hidden md:flex items-center gap-1 px-3 py-1.5 bg-bg-surface2 border border-border rounded-sm text-xs text-text-primary cursor-pointer hover:border-brand/30 transition-colors">
          <select
            value={activeBranch}
            onChange={(e) => setActiveBranch(e.target.value)}
            className="bg-transparent text-xs text-text-primary appearance-none cursor-pointer focus:outline-none"
          >
            <option value="all">All Branches</option>
            <option value="delhi">Delhi</option>
            <option value="mumbai">Mumbai</option>
            <option value="chennai">Chennai</option>
          </select>
          <ChevronDown className="w-3 h-3 text-text-muted" />
        </div>

        {/* Search */}
        <button className="w-8 h-8 flex items-center justify-center text-text-muted hover:text-text-heading bg-bg-surface2 border border-border rounded-sm transition-colors">
          <Search className="w-4 h-4" />
        </button>

        {/* Notifications */}
        <button className="relative w-8 h-8 flex items-center justify-center text-text-muted hover:text-text-heading bg-bg-surface2 border border-border rounded-sm transition-colors">
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-danger text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        {/* Dark mode toggle */}
        <button className="w-8 h-8 flex items-center justify-center text-text-muted hover:text-text-heading bg-bg-surface2 border border-border rounded-sm transition-colors">
          <Moon className="w-4 h-4" />
        </button>

        {/* User avatar */}
        <div className="flex items-center gap-2 px-2 py-1 rounded-sm hover:bg-white/5 cursor-pointer transition-colors">
          <div className="w-7 h-7 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {user?.avatarInitials ?? 'RS'}
          </div>
          <div className="hidden lg:block">
            <p className="text-xs font-semibold text-text-heading leading-none">{user?.name ?? 'Ravi Sharma'}</p>
            <p className="text-[10px] text-text-muted capitalize leading-none mt-0.5">{user?.role ?? 'owner'}</p>
          </div>
          <ChevronDown className="w-3 h-3 text-text-muted hidden lg:block" />
        </div>

        {/* Create Trip CTA */}
        <button
          onClick={() => navigate('/trips/new')}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-zinc-200 text-black text-xs font-semibold rounded-sm transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Create Trip</span>
        </button>
      </div>
    </header>
  )
}
