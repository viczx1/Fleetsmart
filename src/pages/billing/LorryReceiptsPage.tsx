import { useState } from 'react'
import { Search, Plus, FileText, Download, Printer, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'

export default function LorryReceiptsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const lorryReceipts = [
    { id: 'LR-2026-00142', date: '2025-05-21', consignor: 'Sai Kiran Transports', consignee: 'Delphi Warehousing', origin: 'Chennai', destination: 'Delhi', status: 'signed', weightMt: 18.5 },
    { id: 'LR-2026-00144', date: '2025-05-21', consignor: 'Balaji Traders', consignee: 'Kolkata Wholesale Depot', origin: 'Jaipur', destination: 'Kolkata', status: 'signed', weightMt: 22.0 },
    { id: 'LR-2026-00148', date: '2025-05-21', consignor: 'Mahavir Logistics', consignee: 'Nagpur Cold Storage', origin: 'Mumbai', destination: 'Nagpur', status: 'issued', weightMt: 14.2 },
    { id: 'LR-2026-00155', date: '2025-05-22', consignor: 'ABC Industries', consignee: 'Hyderabad Pharma Hub', origin: 'Bangalore', destination: 'Hyderabad', status: 'issued', weightMt: 8.5 },
    { id: 'LR-2026-00161', date: '2025-05-21', consignor: 'Shree Ganesh Enterprises', consignee: 'Surat Textiles Association', origin: 'Lucknow', destination: 'Surat', status: 'draft', weightMt: 16.0 },
  ]

  const filteredLRs = lorryReceipts.filter(lr =>
    lr.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lr.consignor.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lr.consignee.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleDownload = (id: string) => {
    toast.success(`Lorry Receipt PDF for ${id} download started!`)
  }

  const handlePrint = (id: string) => {
    toast.success(`Printing Lorry Receipt ${id}...`)
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader title="Lorry Receipts (LR)" subtitle="Auto-generated transport consignment receipts and weightments" />
        <button
          onClick={() => toast.success('LR creation wizard opened!')}
          className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-zinc-200 text-black text-xs font-semibold rounded-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Lorry Receipt
        </button>
      </div>

      {/* Search and filter */}
      <div className="p-4 bg-bg-surface border-b border-border flex justify-end flex-shrink-0">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search LR number, consignor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-bg-surface3 border border-border rounded-sm text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-accent transition-colors"
          />
        </div>
      </div>

      {/* Table grid (Scrollable) */}
      <div className="flex-1 overflow-auto p-4">
        <div className="bg-bg-surface border border-border rounded-md shadow-card overflow-hidden">
          {filteredLRs.length === 0 ? (
            <div className="p-12 text-center text-xs text-text-muted">
              No Lorry Receipts found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-bg-surface2 text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                    <th className="py-3 px-4">LR Number</th>
                    <th className="py-3 px-4">Consignor</th>
                    <th className="py-3 px-4">Consignee</th>
                    <th className="py-3 px-4">Route</th>
                    <th className="py-3 px-4 text-right">Weight (MT)</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-xs text-text-primary">
                  {filteredLRs.map((lr) => (
                    <tr key={lr.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-white">{lr.id}</td>
                      <td className="py-3 px-4 font-medium text-white">{lr.consignor}</td>
                      <td className="py-3 px-4 font-medium text-white">{lr.consignee}</td>
                      <td className="py-3 px-4 text-text-muted">
                        <span className="text-text-primary">{lr.origin}</span> → <span className="text-text-primary">{lr.destination}</span>
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-medium">{lr.weightMt.toFixed(1)} MT</td>
                      <td className="py-3 px-4">
                        <span className={`inline-block px-2 py-0.5 text-[9px] font-bold uppercase rounded-full ${
                          lr.status === 'signed'
                            ? 'bg-success/10 text-success'
                            : lr.status === 'draft'
                            ? 'bg-neutral-500/10 text-neutral-400'
                            : 'bg-warning/10 text-warning'
                        }`}>
                          {lr.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handlePrint(lr.id)}
                            className="p-1.5 bg-white/5 hover:bg-white/10 border border-border text-white rounded-sm transition-colors"
                            title="Print Bilty"
                          >
                            <Printer className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDownload(lr.id)}
                            className="px-2.5 py-1.5 bg-white text-black hover:bg-zinc-200 text-[10px] font-semibold rounded-sm transition-colors flex items-center gap-1"
                          >
                            <Download className="w-3 h-3" />
                            PDF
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
    </div>
  )
}
