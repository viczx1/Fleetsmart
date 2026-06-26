import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Truck, Fuel, Shield, IndianRupee, MapPin } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import StatusBadge from '@/components/shared/StatusBadge'
import { trucks } from '@/data'
import { formatINR, formatINRShort } from '@/lib/utils'

export default function TrucksListPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'moving' | 'stopped' | 'delayed' | 'idle' | 'maintenance'>('all')

  const totalTrucks = trucks.length
  const movingTrucks = trucks.filter((t) => t.status === 'moving').length
  const idleTrucks = trucks.filter((t) => t.status === 'idle').length
  const maintTrucks = trucks.filter((t) => t.status === 'maintenance').length

  const filteredTrucks = trucks.filter((truck) => {
    const matchesSearch =
      truck.registration.toLowerCase().includes(searchQuery.toLowerCase()) ||
      truck.driverName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      truck.model.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus =
      statusFilter === 'all' || truck.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex-shrink-0">
        <PageHeader title="Fleet Management" subtitle="Monitor vehicle health, assignments, and financial performance" />
      </div>

      {/* KPI Cards Strip */}
      <div className="p-4 grid grid-cols-2 md:grid-cols-4 gap-3 bg-bg-surface border-b border-border flex-shrink-0">
        <div className="bg-bg-surface2 border border-border rounded-sm p-3">
          <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Total Fleet</p>
          <p className="font-heading text-lg font-bold text-white mt-0.5">{totalTrucks} vehicles</p>
        </div>
        <div className="bg-bg-surface2 border border-border rounded-sm p-3">
          <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Active Running</p>
          <p className="font-heading text-lg font-bold text-success mt-0.5">{movingTrucks} in transit</p>
        </div>
        <div className="bg-bg-surface2 border border-border rounded-sm p-3">
          <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Idle / Parked</p>
          <p className="font-heading text-lg font-bold text-warning mt-0.5">{idleTrucks} waiting</p>
        </div>
        <div className="bg-bg-surface2 border border-border rounded-sm p-3">
          <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">In Workshop</p>
          <p className="font-heading text-lg font-bold text-neutral-400 mt-0.5">{maintTrucks} service</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 bg-bg-surface border-b border-border flex flex-col md:flex-row gap-3 items-center justify-between flex-shrink-0">
        {/* Tabs */}
        <div className="flex items-center border border-border rounded-sm p-0.5 w-full md:w-auto bg-black overflow-x-auto">
          {(['all', 'moving', 'stopped', 'delayed', 'idle', 'maintenance'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setStatusFilter(filter)}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap ${
                statusFilter === filter
                  ? 'bg-white/10 text-white'
                  : 'text-text-muted hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search registration, driver, model..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-bg-surface3 border border-border rounded-sm text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-accent transition-colors"
          />
        </div>
      </div>

      {/* Grid Content (Scrollable) */}
      <div className="flex-1 overflow-y-auto p-4">
        {filteredTrucks.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm text-text-muted">No vehicles match your filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredTrucks.map((truck) => (
              <div
                key={truck.id}
                className="bg-bg-surface border border-border rounded-md p-4 shadow-card flex flex-col justify-between hover:shadow-glow hover:-translate-y-0.5 transition-all duration-200"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white/5 border border-border rounded-sm flex items-center justify-center">
                      <Truck className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-mono text-sm font-bold text-white tracking-wide">
                        {truck.registration}
                      </p>
                      <p className="text-[10px] text-text-muted">
                        {truck.make} {truck.model}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={truck.status} />
                </div>

                {/* Driver */}
                <div className="mb-4 space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-text-muted">Driver</span>
                    <span className="text-text-primary font-medium">{truck.driverName}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-text-muted">Odometer</span>
                    <span className="text-white font-mono">{truck.odometer.toLocaleString('en-IN')} km</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-text-muted">Monthly EMI</span>
                    <span className="text-white font-mono">{formatINRShort(truck.emiMonthly)}</span>
                  </div>
                </div>

                {/* Fuel gauge */}
                <div className="mb-4">
                  <div className="flex justify-between items-center text-[10px] mb-1">
                    <span className="flex items-center gap-1 text-text-muted">
                      <Fuel className="w-3.5 h-3.5" />
                      Fuel Status
                    </span>
                    <span className="font-medium text-white">{truck.fuelLevel}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 border border-border rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        truck.fuelLevel < 20 ? 'bg-danger' : 'bg-white/60'
                      }`}
                      style={{ width: `${truck.fuelLevel}%` }}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-border flex items-center gap-2">
                  <Link
                    to={`/fleet/${truck.id}/pnl`}
                    className="flex-1 py-1.5 bg-white/5 hover:bg-white/10 text-center rounded-sm text-xs text-white font-medium border border-border transition-colors flex items-center justify-center gap-1"
                  >
                    <IndianRupee className="w-3.5 h-3.5" />
                    P&L Report
                  </Link>
                  <Link
                    to="/live-tracking"
                    className="py-1.5 px-3 bg-white hover:bg-zinc-200 text-black rounded-sm text-xs font-semibold transition-colors flex items-center justify-center"
                    title="Track vehicle"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
