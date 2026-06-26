import { useState, useMemo } from 'react'
import { 
  Search, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  FileSpreadsheet, 
  Plus, 
  Download, 
  Coins, 
  ExternalLink,
  RefreshCw,
  CreditCard
} from 'lucide-react'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'

interface Payment {
  id: string
  utr: string
  customerName: string
  date: string
  mode: string
  amount: number
  invoiceId: string
  status: 'reconciled' | 'pending' | 'disputed'
}

const INITIAL_PAYMENTS: Payment[] = [
  { id: 'PAY-77101', utr: 'AXISN26177002', customerName: 'Tata Motors Ltd', date: '2026-06-25', mode: 'NEFT', amount: 480000, invoiceId: 'INV-2026-004', status: 'reconciled' },
  { id: 'PAY-77102', utr: 'HDFCR26177119', customerName: 'JSW Steel Corp', date: '2026-06-24', mode: 'RTGS', amount: 350000, invoiceId: 'INV-2026-002', status: 'reconciled' },
  { id: 'PAY-77103', utr: 'SBINU26177234', customerName: 'Reliance Retail Ltd', date: '2026-06-23', mode: 'UPI', amount: 120000, invoiceId: 'INV-2026-007', status: 'pending' },
  { id: 'PAY-77104', utr: 'BARCN26177558', customerName: 'Hindalco Industries', date: '2026-06-21', mode: 'NEFT', amount: 650000, invoiceId: 'INV-2026-001', status: 'reconciled' },
  { id: 'PAY-77105', utr: 'ICICR26177890', customerName: 'ITC Limited', date: '2026-06-20', mode: 'Bank Transfer', amount: 320000, invoiceId: 'INV-2026-005', status: 'disputed' },
  { id: 'PAY-77106', utr: 'KOTKR26177991', customerName: 'Varun Beverages', date: '2026-06-18', mode: 'RTGS', amount: 280000, invoiceId: 'INV-2026-009', status: 'reconciled' }
]

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>(INITIAL_PAYMENTS)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<'all' | 'reconciled' | 'pending' | 'disputed'>('all')

  const metrics = useMemo(() => {
    return {
      total: payments.reduce((sum, p) => sum + p.amount, 0),
      reconciled: payments.filter(p => p.status === 'reconciled').reduce((sum, p) => sum + p.amount, 0),
      pending: payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0),
      disputed: payments.filter(p => p.status === 'disputed').reduce((sum, p) => sum + p.amount, 0)
    }
  }, [payments])

  const filteredPayments = useMemo(() => {
    return payments.filter(p => {
      const matchesSearch = 
        p.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.utr.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.invoiceId.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesTab = activeTab === 'all' || p.status === activeTab
      return matchesSearch && matchesTab
    })
  }, [payments, searchQuery, activeTab])

  const formatRupee = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value)
  }

  const handleReconcile = (id: string) => {
    toast.success(`Payment ${id} reconciled successfully!`, {
      description: 'Auto-updated customer outstanding account ledger.'
    })
    setPayments(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, status: 'reconciled' }
      }
      return p
    }))
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader 
          title="Payments & Collections" 
          subtitle="Audit incoming customer freight invoice settlements, clearing status, and bank transaction registers" 
        />
        <div className="flex items-center gap-2">
          <button 
            onClick={() => toast.info('Refreshed bank transaction feeds')}
            className="p-2 border border-border text-text-muted hover:text-white rounded-sm hover:bg-bg-surface2 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={() => toast.success('Payments CSV log downloaded.')}
            className="p-2 border border-border text-text-muted hover:text-white rounded-sm hover:bg-bg-surface2 transition-all"
            title="Download CSV"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={() => toast.success('Mock manual receipt recorder opened')}
            className="px-3 py-1.5 bg-white text-black hover:bg-zinc-200 text-xs font-semibold rounded-sm transition-all flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            Record Payment
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-border divide-y md:divide-y-0 md:divide-x divide-border bg-bg-surface text-center flex-shrink-0">
        <div className="p-3">
          <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Total Received</p>
          <p className="text-lg font-bold text-white mt-1">{formatRupee(metrics.total)}</p>
        </div>
        <div className="p-3">
          <p className="text-[10px] text-success uppercase font-bold tracking-wider">Reconciled Collections</p>
          <p className="text-lg font-bold text-success mt-1">{formatRupee(metrics.reconciled)}</p>
        </div>
        <div className="p-3">
          <p className="text-[10px] text-warning uppercase font-bold tracking-wider">Pending Bank Clearing</p>
          <p className="text-lg font-bold text-warning mt-1">{formatRupee(metrics.pending)}</p>
        </div>
        <div className="p-3">
          <p className="text-[10px] text-danger uppercase font-bold tracking-wider">Disputed Accounts</p>
          <p className="text-lg font-bold text-danger mt-1">{formatRupee(metrics.disputed)}</p>
        </div>
      </div>

      {/* Query Bar */}
      <div className="p-4 bg-bg-surface border-b border-border flex flex-col sm:flex-row items-center gap-3 flex-shrink-0">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search by customer name, UTR code, invoice number..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-black border border-border rounded-sm py-2 pl-9 pr-4 text-xs text-white placeholder-text-muted focus:outline-none focus:border-border-accent"
          />
        </div>
        
        {/* Tab switcher */}
        <div className="flex bg-black border border-border p-0.5 rounded w-full sm:w-auto">
          {(['all', 'reconciled', 'pending', 'disputed'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 sm:flex-initial px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm transition-colors ${
                activeTab === tab 
                  ? 'bg-white text-black font-semibold' 
                  : 'text-text-muted hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Table grid */}
      <div className="flex-1 overflow-auto p-4">
        {filteredPayments.length === 0 ? (
          <div className="bg-bg-surface border border-border rounded-md p-10 text-center flex flex-col items-center justify-center gap-3 max-w-lg mx-auto mt-6">
            <Coins className="w-10 h-10 text-text-muted" />
            <p className="text-sm font-semibold text-white">No Payments Recorded</p>
            <p className="text-xs text-text-muted">No transactions match your search filter criteria.</p>
          </div>
        ) : (
          <div className="border border-border rounded-md overflow-hidden bg-bg-surface shadow-card">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-black text-[10px] uppercase font-bold text-text-muted tracking-wider">
                  <th className="p-3">Payment ID / UTR</th>
                  <th className="p-3">Consignor</th>
                  <th className="p-3">Invoice Ref</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Channel</th>
                  <th className="p-3 text-right">Settled Amount</th>
                  <th className="p-3 text-center">Status</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-xs">
                {filteredPayments.map(payment => (
                  <tr key={payment.id} className="hover:bg-white/[0.01] transition-colors">
                    
                    <td className="p-3">
                      <div className="font-semibold text-white">{payment.id}</div>
                      <div className="text-[10px] text-text-muted font-mono mt-0.5">UTR: {payment.utr}</div>
                    </td>

                    <td className="p-3 font-semibold text-white">
                      {payment.customerName}
                    </td>

                    <td className="p-3 font-mono text-white">
                      {payment.invoiceId}
                    </td>

                    <td className="p-3 text-text-muted font-mono">
                      {payment.date}
                    </td>

                    <td className="p-3 font-medium text-white">
                      {payment.mode}
                    </td>

                    <td className="p-3 text-right font-bold text-white">
                      {formatRupee(payment.amount)}
                    </td>

                    <td className="p-3 text-center">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-bold uppercase rounded-full border ${
                        payment.status === 'reconciled'
                          ? 'bg-success/10 text-success border-success/20'
                          : payment.status === 'pending'
                          ? 'bg-warning/10 text-warning border-warning/20'
                          : 'bg-danger/10 text-danger border-danger/20'
                      }`}>
                        {payment.status === 'reconciled' && <CheckCircle2 className="w-2.5 h-2.5" />}
                        {payment.status === 'pending' && <Clock className="w-2.5 h-2.5" />}
                        {payment.status === 'disputed' && <AlertCircle className="w-2.5 h-2.5" />}
                        {payment.status}
                      </span>
                    </td>

                    <td className="p-3">
                      <div className="flex items-center justify-center gap-2">
                        {payment.status !== 'reconciled' && (
                          <button
                            onClick={() => handleReconcile(payment.id)}
                            className="px-2 py-1 bg-white text-black hover:bg-zinc-200 rounded-sm text-[10px] font-semibold"
                          >
                            Reconcile
                          </button>
                        )}
                        <button
                          onClick={() => toast.success(`Receipt downloaded for ${payment.id}`)}
                          className="p-1.5 border border-border hover:bg-bg-surface2 rounded-sm text-text-primary"
                          title="Download Receipt"
                        >
                          <Download className="w-3.5 h-3.5" />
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
