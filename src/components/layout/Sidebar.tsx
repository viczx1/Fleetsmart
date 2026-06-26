import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard, MapPin, Route, ClipboardList,
  Truck, Users, Fuel, Wrench,
  FileText, FileBox, ScrollText,
  TrendingUp, CreditCard, Banknote, Receipt, BarChart3,
  CalendarCheck, FolderOpen, AlertTriangle,
  Building2, ExternalLink,
  BarChart2,
  UserCog, GitBranch, Plug, ShieldCheck, Settings,
  ChevronLeft, ChevronRight,
} from 'lucide-react'
import { useUiStore } from '@/stores/uiStore'
import { useNotificationStore } from '@/stores/notificationStore'
import SidebarNavItem from './SidebarNavItem'
import { cn } from '@/lib/utils'

interface NavSection {
  label?: string
  items: {
    to: string
    icon: LucideIcon
    label: string
    badge?: number
    end?: boolean
  }[]
}

export default function Sidebar() {
  const sidebarCollapsed = useUiStore((s) => s.sidebarCollapsed)
  const toggleSidebar = useUiStore((s) => s.toggleSidebar)
  const unreadCount = useNotificationStore((s) => s.unreadCount)

  const navSections: NavSection[] = [
    {
      items: [
        { to: '/dashboard',     icon: LayoutDashboard, label: 'Dashboard',     end: true },
        { to: '/live-tracking', icon: MapPin,          label: 'Live Tracking' },
      ],
    },
    {
      label: 'OPERATIONS',
      items: [
        { to: '/trips',                icon: Route,         label: 'Trips' },
        { to: '/trips?view=dispatch',  icon: ClipboardList, label: 'Dispatch Board' },
      ],
    },
    {
      label: 'FLEET',
      items: [
        { to: '/fleet',       icon: Truck,  label: 'Trucks' },
        { to: '/drivers',     icon: Users,  label: 'Drivers' },
        { to: '/fuel',        icon: Fuel,   label: 'Fuel Intelligence' },
        { to: '/maintenance', icon: Wrench, label: 'Maintenance' },
      ],
    },
    {
      label: 'BILLING',
      items: [
        { to: '/billing/invoices',         icon: FileText,   label: 'Invoices' },
        { to: '/billing/lorry-receipts',   icon: FileBox,    label: 'Lorry Receipts' },
        { to: '/billing/eway-bills',       icon: ScrollText, label: 'e-Way Bills' },
      ],
    },
    {
      label: 'FINANCE',
      items: [
        { to: '/finance/pnl',          icon: TrendingUp, label: 'P&L Dashboard' },
        { to: '/finance/receivables',  icon: CreditCard, label: 'Receivables' },
        { to: '/finance/payments',     icon: Banknote,   label: 'Payments' },
        { to: '/finance/expenses',     icon: Receipt,    label: 'Expenses' },
        { to: '/finance/cashflow',     icon: BarChart3,  label: 'Cash Flow' },
      ],
    },
    {
      label: 'COMPLIANCE',
      items: [
        { to: '/compliance',           icon: CalendarCheck, label: 'Calendar' },
        { to: '/compliance/documents', icon: FolderOpen,    label: 'Documents' },
        { to: '/compliance/alerts',    icon: AlertTriangle, label: 'Alerts', badge: unreadCount },
      ],
    },
    {
      label: 'CUSTOMER',
      items: [
        { to: '/customers',         icon: Building2,    label: 'Customers' },
        { to: '/track/demo-token',  icon: ExternalLink, label: 'Tracking Portal' },
      ],
    },
    {
      label: 'REPORTS',
      items: [
        { to: '/reports', icon: BarChart2, label: 'Reports & Analytics' },
      ],
    },
    {
      label: 'SETTINGS',
      items: [
        { to: '/settings/users',        icon: UserCog,    label: 'Users & Roles' },
        { to: '/settings/branches',     icon: GitBranch,  label: 'Branches' },
        { to: '/settings/integrations', icon: Plug,       label: 'Integrations' },
        { to: '/settings/audit-logs',   icon: ShieldCheck,label: 'Audit Logs' },
        { to: '/settings',             icon: Settings,   label: 'System Settings', end: true },
      ],
    },
  ]

  return (
    <aside
      className={cn(
        'fixed top-0 left-0 h-full bg-bg-surface border-r border-border flex flex-col z-40 transition-all duration-300 overflow-hidden',
        sidebarCollapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo area */}
      <div className={cn(
        'flex items-center border-b border-border flex-shrink-0',
        sidebarCollapsed ? 'justify-center px-3 py-4' : 'justify-between px-4 py-4'
      )}>
        {!sidebarCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-white rounded flex items-center justify-center flex-shrink-0">
              <Truck className="w-4 h-4 text-black" />
            </div>
            <div>
              <p className="font-heading font-bold text-sm text-text-heading leading-none">FleetSmart</p>
              <p className="text-text-muted text-xs">Fleet Operating System</p>
            </div>
          </div>
        )}
        {sidebarCollapsed && (
          <div className="w-7 h-7 bg-white rounded flex items-center justify-center">
            <Truck className="w-4 h-4 text-black" />
          </div>
        )}
        <button
          onClick={toggleSidebar}
          className={cn(
            'w-6 h-6 rounded flex items-center justify-center text-text-muted hover:text-text-heading hover:bg-white/5 transition-colors flex-shrink-0',
            sidebarCollapsed && 'hidden'
          )}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {navSections.map((section, si) => (
          <div key={si} className={si > 0 ? 'mt-4' : ''}>
            {section.label && !sidebarCollapsed && (
              <p className="text-[10px] font-semibold text-text-muted/60 tracking-widest uppercase px-3 pb-1.5 pt-0.5">
                {section.label}
              </p>
            )}
            {section.label && sidebarCollapsed && (
              <div className="my-1 border-t border-border/50" />
            )}
            {section.items.map((item) => (
              <SidebarNavItem
                key={item.to}
                to={item.to}
                icon={item.icon}
                label={item.label}
                collapsed={sidebarCollapsed}
                badge={item.badge}
                end={item.end}
              />
            ))}
          </div>
        ))}
      </nav>

      {/* Bottom collapse toggle */}
      <div className="border-t border-border p-2 flex-shrink-0">
        <button
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center gap-2 py-2 text-text-muted hover:text-text-heading hover:bg-white/5 rounded-sm transition-colors"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span className="text-xs">Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  )
}
