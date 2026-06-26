import { useState } from 'react'
import { Search, Send, Link as LinkIcon, DollarSign, Calendar, Clock, AlertTriangle } from 'lucide-react'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'
import { collectionsAging } from '@/data'
import { formatINR } from '@/lib/utils'

export default function AccountsReceivablePage() {
  const [searchQuery, setSearchQuery] = useState('')

  // Mock Invoice List for receivables
  const invoices = [
    { id: 'INV-2026-0041', client: 'Balaji Traders', amount: 185000, due: '2025-05-10', overdueDays: 11, status: 'overdue' },
    { id: 'INV-2026-0045', client: 'Sai Kiran Transports', amount: 52400, due: '2025-05-24', overdueDays: 0, status: 'pending' },
    { id: 'INV-2026-0048', client: 'Mahavir Logistics', amount: 285000, due: '2025-04-18', overdueDays: 33, status: 'overdue' },
    { id: 'INV-2026-0050', client: 'ABC Industries', amount: 198000, due: '2025-05-20', overdueDays: 1, status: 'overdue' },
    { id: 'INV-2026-0052', client: 'Kapoor Freight', amount: 122100, due: '2025-06-05', overdueDays: 0, status: 'pending' },
  ]

  const totalOutstanding = invoices.reduce((sum, inv) => sum + inv.amount, 0)
  const totalOverdue = invoices.filter(inv => inv.status === 'overdue').reduce((sum, inv) => sum + inv.amount, 0)

  const filteredInvoices = invoices.filter(inv =>
    inv.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inv.id.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleWhatsappReminder = (client: string) => {
    toast.success(`WhatsApp collection reminder sent to ${client}!`)
  }

  const handleCopyLink = (invId: string) => {
    toast.success(`Razorpay payment link for ${invId} copied to clipboard!`)
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex-shrink-0">
        <PageHeader title="Accounts Receivable" subtitle="Track pending collections, payment aging, and send client reminders" />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* KPI Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card flex items-center justify-between">
            <div>
              <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Total Outstanding</p>
              <p className="font-heading text-xl font-bold text-white mt-1">{formatINR(totalOutstanding)}</p>
              <p className="text-[10px] text-text-muted mt-1">Across {invoices.length} active invoices</p>
            </div>
            <div className="w-10 h-10 rounded-md bg-white/5 border border-border flex items-center justify-center text-text-muted">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card flex items-center justify-between">
            <div>
              <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Total Overdue</p>
              <p className="font-heading text-xl font-bold text-danger mt-1">{formatINR(totalOverdue)}</p>
              <p className="text-[10px] text-danger mt-1 flex items-center gap-0.5">
                <AlertTriangle className="w-3 h-3" /> Action required
              </p>
            </div>
            <div className="w-10 h-10 rounded-md bg-danger/10 border border-danger/20 flex items-center justify-center text-danger">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card flex items-center justify-between">
            <div>
              <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Avg Collection Period</p>
              <p className="font-heading text-xl font-bold text-white mt-1">42 Days</p>
              <p className="text-[10px] text-success mt-1">Improved from 48 days</p>
            </div>
            <div className="w-10 h-10 rounded-md bg-white/5 border border-border flex items-center justify-center text-text-muted">
              <Clock className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Aging analysis */}
        <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card">
          <p className="text-xs font-semibold text-text-heading mb-4">Receivables Aging Breakdown</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {collectionsAging.map((bucket) => {
              const percentages = ((bucket.amount / 1832100) * 100).toFixed(0)
              return (
                <div key={bucket.label} className="bg-bg-surface2 border border-border p-3 rounded-sm">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-medium text-text-primary">{bucket.label}</span>
                    <span className="text-[10px] font-mono text-text-muted">{percentages}%</span>
                  </div>
                  <p className="text-sm font-bold text-white font-mono">{formatINR(bucket.amount)}</p>
                  <div className="w-full h-1 bg-white/5 border border-border mt-2 rounded-full overflow-hidden">
                    <div className="h-full bg-white/60 rounded-full" style={{ width: `${percentages}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Invoices List */}
        <div className="bg-bg-surface border border-border rounded-md shadow-card overflow-hidden">
          <div className="p-4 border-b border-border flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-xs font-semibold text-text-heading">Overdue & Pending Invoices</p>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search invoice ID or client..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 bg-bg-surface3 border border-border rounded-sm text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-accent transition-colors"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-bg-surface2 text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                  <th className="py-3 px-4">Invoice ID</th>
                  <th className="py-3 px-4">Client</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4">Due Date</th>
                  <th className="py-3 px-4">Overdue</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Reminders</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-xs text-text-primary">
                {filteredInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 font-mono font-medium text-white">{inv.id}</td>
                    <td className="py-3 px-4 font-medium text-white">{inv.client}</td>
                    <td className="py-3 px-4 text-right font-mono font-semibold">{formatINR(inv.amount)}</td>
                    <td className="py-3 px-4 text-text-muted font-mono">{inv.due}</td>
                    <td className="py-3 px-4 font-mono">
                      {inv.overdueDays > 0 ? (
                        <span className="text-danger font-semibold">{inv.overdueDays} Days</span>
                      ) : (
                        <span className="text-text-muted">—</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-block px-2 py-0.5 text-[9px] font-bold uppercase rounded-full ${
                        inv.status === 'overdue' ? 'bg-danger/10 text-danger' : 'bg-warning/10 text-warning'
                      }`}>
                        {inv.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleWhatsappReminder(inv.client)}
                          className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-border text-white text-[10px] font-medium rounded-sm transition-colors flex items-center gap-1"
                        >
                          <Send className="w-3 h-3" />
                          WhatsApp
                        </button>
                        <button
                          onClick={() => handleCopyLink(inv.id)}
                          className="px-2.5 py-1 bg-white hover:bg-zinc-200 text-black text-[10px] font-semibold rounded-sm transition-colors flex items-center gap-1"
                        >
                          <LinkIcon className="w-3 h-3" />
                          Link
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
