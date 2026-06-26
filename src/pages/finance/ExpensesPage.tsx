import { useState, useMemo } from 'react'
import { 
  Search, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  FileSpreadsheet, 
  Plus, 
  Download, 
  Receipt, 
  Filter,
  RefreshCw,
  Fuel,
  Wrench,
  DollarSign
} from 'lucide-react'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'

interface Expense {
  id: string
  date: string
  entity: string
  type: 'truck' | 'driver' | 'office'
  category: 'fuel' | 'toll' | 'maintenance' | 'allowance' | 'other'
  amount: number
  method: string
  status: 'approved' | 'pending' | 'draft'
}

const INITIAL_EXPENSES: Expense[] = [
  { id: 'EXP-9901', date: '2026-06-25', entity: 'MH12QW1234', type: 'truck', category: 'fuel', amount: 45000, method: 'HPCL Fuel Card', status: 'approved' },
  { id: 'EXP-9902', date: '2026-06-24', entity: 'Rajesh Kumar', type: 'driver', category: 'allowance', amount: 15000, method: 'Cash Advance', status: 'approved' },
  { id: 'EXP-9903', date: '2026-06-24', entity: 'KA51AA9999', type: 'truck', category: 'toll', amount: 8400, method: 'FASTag Auto-debit', status: 'approved' },
  { id: 'EXP-9904', date: '2026-06-23', entity: 'DL01XX5555', type: 'truck', category: 'maintenance', amount: 28500, method: 'Bank Transfer', status: 'pending' },
  { id: 'EXP-9905', date: '2026-06-22', entity: 'Satnam Singh', type: 'driver', category: 'allowance', amount: 12000, method: 'Cash Advance', status: 'approved' },
  { id: 'EXP-9906', date: '2026-06-21', entity: 'HR55Z8888', type: 'truck', category: 'fuel', amount: 38000, method: 'FASTag Fuel Credit', status: 'approved' },
  { id: 'EXP-9907', date: '2026-06-20', entity: 'GJ01ZZ7777', type: 'truck', category: 'maintenance', amount: 11200, method: 'Cash', status: 'draft' }
]

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES)
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')

  const metrics = useMemo(() => {
    return {
      total: expenses.reduce((sum, e) => sum + e.amount, 0),
      fuel: expenses.filter(e => e.category === 'fuel').reduce((sum, e) => sum + e.amount, 0),
      toll: expenses.filter(e => e.category === 'toll').reduce((sum, e) => sum + e.amount, 0),
      maintenance: expenses.filter(e => e.category === 'maintenance').reduce((sum, e) => sum + e.amount, 0),
      allowance: expenses.filter(e => e.category === 'allowance').reduce((sum, e) => sum + e.amount, 0),
    }
  }, [expenses])

  const filteredExpenses = useMemo(() => {
    return expenses.filter(e => {
      const matchesSearch = 
        e.entity.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.method.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesCategory = categoryFilter === 'all' || e.category === categoryFilter
      return matchesSearch && matchesCategory
    })
  }, [expenses, searchQuery, categoryFilter])

  const formatRupee = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value)
  }

  const handleApprove = (id: string) => {
    toast.success(`Expense ${id} approved and finalized!`)
    setExpenses(prev => prev.map(e => {
      if (e.id === id) return { ...e, status: 'approved' }
      return e
    }))
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader 
          title="Expenses Ledger" 
          subtitle="Audit diesel card expenses, road tolls, driver food allowances, workshop invoice files, and general operations overheads" 
        />
        <div className="flex items-center gap-2">
          <button 
            onClick={() => toast.info('Refreshed expenses database')}
            className="p-2 border border-border text-text-muted hover:text-white rounded-sm hover:bg-bg-surface2 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={() => toast.success('Expense sheet downloaded.')}
            className="p-2 border border-border text-text-muted hover:text-white rounded-sm hover:bg-bg-surface2 transition-all"
            title="Download CSV"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={() => toast.success('Mock expense file voucher uploader opened')}
            className="px-3 py-1.5 bg-white text-black hover:bg-zinc-200 text-xs font-semibold rounded-sm transition-all flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            File Claim
          </button>
        </div>
      </div>

      {/* KPI Ribbon */}
      <div className="grid grid-cols-2 md:grid-cols-5 border-b border-border divide-y md:divide-y-0 md:divide-x divide-border bg-bg-surface text-center flex-shrink-0">
        <div className="p-3">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Total Claims</p>
          <p className="text-lg font-bold text-white mt-1">{formatRupee(metrics.total)}</p>
        </div>
        <div className="p-3">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider flex items-center justify-center gap-1">
            <Fuel className="w-3.5 h-3.5" /> Fuel Card
          </p>
          <p className="text-lg font-bold text-white mt-1">{formatRupee(metrics.fuel)}</p>
        </div>
        <div className="p-3">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider flex items-center justify-center gap-1">
            <DollarSign className="w-3.5 h-3.5" /> Toll Debits
          </p>
          <p className="text-lg font-bold text-white mt-1">{formatRupee(metrics.toll)}</p>
        </div>
        <div className="p-3">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider flex items-center justify-center gap-1">
            <Wrench className="w-3.5 h-3.5" /> Repairs / Spares
          </p>
          <p className="text-lg font-bold text-white mt-1">{formatRupee(metrics.maintenance)}</p>
        </div>
        <div className="p-3">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Driver Allowance</p>
          <p className="text-lg font-bold text-white mt-1">{formatRupee(metrics.allowance)}</p>
        </div>
      </div>

      {/* Query Bar */}
      <div className="p-4 bg-bg-surface border-b border-border flex flex-col sm:flex-row items-center gap-3 flex-shrink-0">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search by registration number, driver name, voucher code..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-black border border-border rounded-sm py-2 pl-9 pr-4 text-xs text-white placeholder-text-muted focus:outline-none focus:border-border-accent"
          />
        </div>
        
        {/* Category dropdown */}
        <div className="flex bg-black border border-border p-0.5 rounded w-full sm:w-auto items-center">
          <Filter className="w-3.5 h-3.5 text-text-muted mx-2" />
          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="bg-black text-xs text-white focus:outline-none pr-3 py-1"
          >
            <option value="all">All Categories</option>
            <option value="fuel">Fuel Spends</option>
            <option value="toll">FASTag Tolls</option>
            <option value="maintenance">Maintenance</option>
            <option value="allowance">Driver Wages</option>
            <option value="other">Others</option>
          </select>
        </div>
      </div>

      {/* Main Table view */}
      <div className="flex-1 overflow-auto p-4">
        {filteredExpenses.length === 0 ? (
          <div className="bg-bg-surface border border-border rounded-md p-10 text-center flex flex-col items-center justify-center gap-3 max-w-lg mx-auto mt-6">
            <Receipt className="w-10 h-10 text-text-muted" />
            <p className="text-sm font-semibold text-white">No Expenses Logged</p>
            <p className="text-xs text-text-muted">No expense entries match your filters.</p>
          </div>
        ) : (
          <div className="border border-border rounded-md overflow-hidden bg-bg-surface shadow-card">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-black text-[10px] uppercase font-bold text-text-muted tracking-wider">
                  <th className="p-3">Expense ID</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Entity Reference</th>
                  <th className="p-3">Payment Source</th>
                  <th className="p-3 text-right">Debit Amount</th>
                  <th className="p-3 text-center">Status</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-xs">
                {filteredExpenses.map(expense => (
                  <tr key={expense.id} className="hover:bg-white/[0.01] transition-colors">
                    
                    <td className="p-3 font-semibold text-white">
                      {expense.id}
                    </td>

                    <td className="p-3 text-text-muted font-mono">
                      {expense.date}
                    </td>

                    <td className="p-3">
                      <span className="capitalize font-medium text-white">{expense.category}</span>
                    </td>

                    <td className="p-3">
                      {expense.type === 'truck' ? (
                        <span className="font-mono font-bold text-white bg-bg-surface2 px-1.5 py-0.5 rounded border border-border">{expense.entity}</span>
                      ) : (
                        <span className="font-semibold text-white">{expense.entity}</span>
                      )}
                    </td>

                    <td className="p-3 text-text-muted">
                      {expense.method}
                    </td>

                    <td className="p-3 text-right font-bold text-white">
                      {formatRupee(expense.amount)}
                    </td>

                    <td className="p-3 text-center">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-bold uppercase rounded-full border ${
                        expense.status === 'approved'
                          ? 'bg-success/10 text-success border-success/20'
                          : expense.status === 'pending'
                          ? 'bg-warning/10 text-warning border-warning/20'
                          : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                      }`}>
                        {expense.status === 'approved' && <CheckCircle className="w-2.5 h-2.5" />}
                        {expense.status === 'pending' && <Clock className="w-2.5 h-2.5" />}
                        {expense.status === 'draft' && <AlertTriangle className="w-2.5 h-2.5" />}
                        {expense.status}
                      </span>
                    </td>

                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {expense.status !== 'approved' && (
                          <button
                            onClick={() => handleApprove(expense.id)}
                            className="px-2 py-1 bg-white text-black hover:bg-zinc-200 rounded-sm text-[10px] font-semibold"
                          >
                            Approve
                          </button>
                        )}
                        <button
                          onClick={() => toast.info(`Attached receipt voucher opened for ${expense.id}`)}
                          className="px-2 py-1 border border-border hover:bg-bg-surface2 rounded-sm text-[10px] text-white"
                        >
                          View Voucher
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  )
}
