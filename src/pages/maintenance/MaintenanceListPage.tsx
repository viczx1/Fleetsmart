import { useState } from 'react'
import { Search, Plus, Wrench, ShieldAlert, CheckCircle, MapPin, IndianRupee } from 'lucide-react'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'
import { maintenanceData } from '@/data'
import { formatINR } from '@/lib/utils'

export default function MaintenanceListPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredLogs = maintenanceData.filter(log =>
    log.registration.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleResolve = (id: string, type: string) => {
    toast.success(`Maintenance ${id} (${type}) marked as COMPLETED!`)
  }

  const totalCost = maintenanceData.reduce((sum, item) => sum + item.cost, 0)
  const inProgressCount = maintenanceData.filter(item => item.status === 'in_progress').length

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader title="Maintenance & Workshop" subtitle="Schedule preventative servicing, track breakdowns, and audit service costs" />
        <button
          onClick={() => toast.success('New maintenance schedule window opened!')}
          className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-zinc-200 text-black text-xs font-semibold rounded-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          Schedule Service
        </button>
      </div>

      {/* KPI Cards Strip */}
      <div className="p-4 grid grid-cols-3 gap-3 bg-bg-surface border-b border-border flex-shrink-0">
        <div className="bg-bg-surface2 border border-border rounded-sm p-3">
          <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Total Cost (This Month)</p>
          <p className="font-heading text-base font-bold text-white mt-0.5">{formatINR(totalCost)}</p>
        </div>
        <div className="bg-bg-surface2 border border-border rounded-sm p-3">
          <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Vehicles in Workshop</p>
          <p className="font-heading text-base font-bold text-warning mt-0.5">{inProgressCount} active</p>
        </div>
        <div className="bg-bg-surface2 border border-border rounded-sm p-3">
          <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Scheduled Services</p>
          <p className="font-heading text-base font-bold text-info mt-0.5">
            {maintenanceData.filter(i => i.status === 'scheduled').length} pending
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="p-4 bg-bg-surface border-b border-border flex justify-end flex-shrink-0">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search registration, type, description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-bg-surface3 border border-border rounded-sm text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-accent transition-colors"
          />
        </div>
      </div>

      {/* Table grid (Scrollable) */}
      <div className="flex-1 overflow-auto p-4">
        <div className="bg-bg-surface border border-border rounded-md shadow-card overflow-hidden">
          {filteredLogs.length === 0 ? (
            <div className="p-12 text-center text-xs text-text-muted">
              No active maintenance logs.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-bg-surface2 text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                    <th className="py-3 px-4">Vehicle</th>
                    <th className="py-3 px-4">Service Type</th>
                    <th className="py-3 px-4">Description</th>
                    <th className="py-3 px-4 text-right">Cost</th>
                    <th className="py-3 px-4 font-medium">Garage</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-xs text-text-primary">
                  {filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-white">{log.registration}</td>
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-white">{log.type}</span>
                        <p className="text-[10px] text-text-muted">ID: {log.id}</p>
                      </td>
                      <td className="py-3.5 px-4 text-text-muted max-w-[200px] truncate">{log.description}</td>
                      <td className="py-3.5 px-4 text-right font-mono font-semibold text-white">{formatINR(log.cost)}</td>
                      <td className="py-3.5 px-4 text-text-muted font-medium">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {log.garage}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`inline-block px-2 py-0.5 text-[9px] font-bold uppercase rounded-full ${
                          log.status === 'completed'
                            ? 'bg-success/10 text-success'
                            : log.status === 'in_progress'
                            ? 'bg-warning/10 text-warning'
                            : 'bg-info/10 text-info'
                        }`}>
                          {log.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {log.status !== 'completed' && (
                          <button
                            onClick={() => handleResolve(log.id, log.type)}
                            className="px-2.5 py-1.5 bg-white text-black hover:bg-zinc-200 text-[10px] font-semibold rounded-sm transition-colors flex items-center gap-1 ml-auto"
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                            Log Done
                          </button>
                        )}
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
