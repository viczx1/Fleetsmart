import { useState } from 'react'
import { Search, RefreshCw, AlertCircle, ShieldCheck, HelpCircle } from 'lucide-react'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'

export default function EwayBillsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const ewayBills = [
    { id: 'EWB-382910482910', registration: 'MH12AB5678', client: 'Balaji Traders', route: 'Jaipur → Kolkata', expiresAt: '2025-05-24', status: 'active', daysLeft: 3 },
    { id: 'EWB-382910482912', registration: 'TN09AB1234', client: 'Sai Kiran Transports', route: 'Chennai → Delhi', expiresAt: '2025-05-23', status: 'active', daysLeft: 2 },
    { id: 'EWB-382910482918', registration: 'RJ14IJ7890', client: 'Shree Ganesh Enterprises', route: 'Lucknow → Surat', expiresAt: '2025-05-22', status: 'active', daysLeft: 1 },
    { id: 'EWB-382910482905', registration: 'KA01EF9012', client: 'ABC Industries', route: 'Bangalore → Hyderabad', expiresAt: '2025-05-20', status: 'expired', daysLeft: 0 },
  ]

  const filteredBills = ewayBills.filter(bill =>
    bill.id.includes(searchQuery) ||
    bill.registration.toLowerCase().includes(searchQuery.toLowerCase()) ||
    bill.client.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSync = (id: string) => {
    toast.success(`Fetched latest validity status from NIC for ${id}!`)
  }

  const handleExtend = (id: string) => {
    toast.success(`Validity extension requested for ${id}!`)
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader title="e-Way Bills Center" subtitle="Validate, verify and extend e-Way Bills directly via GSTN portal APIs" />
        <button
          onClick={() => toast.success('Syncing all active e-Way Bills with NIC...')}
          className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-zinc-200 text-black text-xs font-semibold rounded-sm transition-colors"
        >
          <RefreshCw className="w-4 h-4 animate-spin-slow" />
          Sync All Bills
        </button>
      </div>

      {/* Search */}
      <div className="p-4 bg-bg-surface border-b border-border flex justify-end flex-shrink-0">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search Bill number, registration..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-bg-surface3 border border-border rounded-sm text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-accent transition-colors"
          />
        </div>
      </div>

      {/* Table grid (Scrollable) */}
      <div className="flex-1 overflow-auto p-4">
        <div className="bg-bg-surface border border-border rounded-md shadow-card overflow-hidden">
          {filteredBills.length === 0 ? (
            <div className="p-12 text-center text-xs text-text-muted">
              No e-Way Bills found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-bg-surface2 text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                    <th className="py-3 px-4">e-Way Bill Number</th>
                    <th className="py-3 px-4">Vehicle Reg</th>
                    <th className="py-3 px-4">Client</th>
                    <th className="py-3 px-4">Route</th>
                    <th className="py-3 px-4">Expires At</th>
                    <th className="py-3 px-4">Validity status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-xs text-text-primary">
                  {filteredBills.map((bill) => (
                    <tr key={bill.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-white">{bill.id}</td>
                      <td className="py-3 px-4 font-mono text-white font-medium">{bill.registration}</td>
                      <td className="py-3 px-4 font-medium text-white">{bill.client}</td>
                      <td className="py-3 px-4 text-text-muted">{bill.route}</td>
                      <td className="py-3 px-4 text-text-muted font-mono">{bill.expiresAt}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${
                            bill.status === 'active' ? 'bg-success' : 'bg-danger'
                          }`} />
                          <span className={`capitalize font-medium ${
                            bill.status === 'active' ? 'text-success' : 'text-danger'
                          }`}>
                            {bill.status} ({bill.daysLeft}d left)
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleSync(bill.id)}
                            className="p-1.5 bg-white/5 hover:bg-white/10 border border-border text-white rounded-sm transition-colors"
                            title="Fetch Status"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                          </button>
                          {bill.status === 'active' && bill.daysLeft <= 1 && (
                            <button
                              onClick={() => handleExtend(bill.id)}
                              className="px-2.5 py-1.5 bg-white text-black hover:bg-zinc-200 text-[10px] font-semibold rounded-sm transition-colors"
                            >
                              Extend Validity
                            </button>
                          )}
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
