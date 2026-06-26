import { useNavigate } from 'react-router-dom'
import { Plus, FileText, Banknote, Receipt, Fuel, Camera, UserCheck, ShieldCheck } from 'lucide-react'

const actions = [
  { label: 'Create Trip',      icon: Plus,        route: '/trips/new' },
  { label: 'New Invoice',      icon: FileText,    route: '/billing/invoices/new' },
  { label: 'Record Payment',   icon: Banknote,    route: '/finance/payments' },
  { label: 'Add Expense',      icon: Receipt,     route: '/finance/expenses' },
  { label: 'Add Fuel Entry',   icon: Fuel,        route: '/fuel/log' },
  { label: 'Upload POD',       icon: Camera,      route: '/trips' },
  { label: 'Assign Driver',    icon: UserCheck,   route: '/drivers' },
  { label: 'Compliance Check', icon: ShieldCheck, route: '/compliance' },
]

export default function QuickActionsBar() {
  const navigate = useNavigate()

  return (
    <div className="bg-bg-surface border-t border-border px-4 py-3">
      <div className="flex items-center gap-1 overflow-x-auto">
        {actions.map((action) => {
          const Icon = action.icon
          return (
            <button
              key={action.label}
              onClick={() => navigate(action.route)}
              className="flex flex-col items-center gap-1.5 px-4 py-2 rounded-sm hover:bg-bg-surface2 group transition-colors flex-shrink-0 min-w-[80px]"
            >
              <div className="w-9 h-9 rounded-md bg-bg-surface3 flex items-center justify-center group-hover:bg-brand/10 transition-colors">
                <Icon className="w-4 h-4 text-text-muted group-hover:text-brand transition-colors" />
              </div>
              <span className="text-[10px] text-text-muted group-hover:text-text-primary transition-colors text-center leading-tight">{action.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
