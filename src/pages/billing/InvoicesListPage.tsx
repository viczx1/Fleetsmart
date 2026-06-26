import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Plus, Calendar, ExternalLink, Mail, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'
import { formatINR } from '@/lib/utils'

export default function InvoicesListPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'paid' | 'overdue' | 'disputed'>('all')

  const invoices = [
    { id: 'INV-2026-0041', client: 'Balaji Traders', amount: 185000, date: '2025-05-10', status: 'overdue' },
    { id: 'INV-2026-0045', client: 'Sai Kiran Transports', amount: 52400, date: '2025-05-24', status: 'pending' },
    { id: 'INV-2026-0048', client: 'Mahavir Logistics', amount: 285000, date: '2025-04-18', status: 'overdue' },
    { id: 'INV-2026-0050', client: 'ABC Industries', amount: 198000, date: '2025-05-20', status: 'paid' },
    { id: 'INV-2026-0052', client: 'Kapoor Freight', amount: 122100, date: '2025-05-25', status: 'pending' },
    { id: 'INV-2026-0053', client: 'Balaji Traders', amount: 44200, date: '2025-05-21', status: 'paid' },
    { id: 'INV-2026-0055', client: 'Shree Ganesh Enterprises', amount: 315000, date: '2025-05-19', status: 'disputed' },
  ]

  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch =
      inv.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.client.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTab = activeTab === 'all' || inv.status === activeTab
    return matchesSearch && matchesTab
  })

  const handleSendEmail = (id: string, client: string) => {
    toast.success(`Invoice ${id} emailed to ${client}!`)
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader title="Invoices Center" subtitle="Generate, monitor, and collect payments on GST freight invoices" />
        <Link
          to="/billing/invoices/new"
          className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-zinc-200 text-black text-xs font-semibold rounded-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create Invoice
        </Link>
      </div>

      {/* Filter Tabs & Search */}
      <div className="p-4 bg-bg-surface border-b border-border flex flex-col md:flex-row gap-3 items-center justify-between flex-shrink-0">
        <div className="flex items-center border border-border rounded-sm p-0.5 w-full md:w-auto bg-black overflow-x-auto">
          {(['all', 'pending', 'paid', 'overdue', 'disputed'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-sm capitalize transition-colors whitespace-nowrap ${
                activeTab === tab ? 'bg-white/10 text-white' : 'text-text-muted hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search invoice number or client..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-bg-surface3 border border-border rounded-sm text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-accent transition-colors"
          />
        </div>
      </div>

      {/* Grid Table (Scrollable) */}
      <div className="flex-1 overflow-auto p-4">
        <div className="bg-bg-surface border border-border rounded-md shadow-card overflow-hidden">
          {filteredInvoices.length === 0 ? (
            <div className="p-12 text-center text-xs text-text-muted">
              No invoices match your criteria.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-bg-surface2 text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                    <th className="py-3 px-4">Invoice ID</th>
                    <th className="py-3 px-4">Client</th>
                    <th className="py-3 px-4 text-right">Amount</th>
                    <th className="py-3 px-4">Issue Date</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-xs text-text-primary">
                  {filteredInvoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-white">
                        <Link to={`/billing/invoices/${inv.id}`} className="hover:underline">
                          {inv.id}
                        </Link>
                      </td>
                      <td className="py-3 px-4 font-medium text-white">{inv.client}</td>
                      <td className="py-3 px-4 text-right font-mono font-semibold">{formatINR(inv.amount)}</td>
                      <td className="py-3 px-4 text-text-muted font-mono">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-text-muted" />
                          {inv.date}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-block px-2 py-0.5 text-[9px] font-bold uppercase rounded-full ${
                          inv.status === 'paid'
                            ? 'bg-success/10 text-success'
                            : inv.status === 'overdue'
                            ? 'bg-danger/10 text-danger'
                            : inv.status === 'disputed'
                            ? 'bg-neutral-500/10 text-neutral-400'
                            : 'bg-warning/10 text-warning'
                        }`}>
                          {inv.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleSendEmail(inv.id, inv.client)}
                            className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-border text-white text-[10px] font-medium rounded-sm transition-colors flex items-center gap-1"
                          >
                            <Mail className="w-3 h-3" />
                            Email
                          </button>
                          <Link
                            to={`/billing/invoices/${inv.id}`}
                            className="px-2.5 py-1 bg-white text-black hover:bg-zinc-200 text-[10px] font-semibold rounded-sm transition-colors flex items-center gap-1"
                          >
                            <ExternalLink className="w-3 h-3" />
                            View
                          </Link>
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
    </div>
  )
}
