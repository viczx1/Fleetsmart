import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Star, Phone, Shield, FileText, Calendar, IndianRupee, Trophy } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import { drivers } from '@/data'
import { getInitials, formatINR } from '@/lib/utils'

export default function DriversListPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<'all' | 'high_safety' | 'pending_advance'>('all')

  const filteredDrivers = drivers.filter((driver) => {
    const matchesSearch =
      driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.phone.includes(searchQuery)

    const matchesFilter =
      activeFilter === 'all'
        ? true
        : activeFilter === 'high_safety'
        ? driver.safetyScore >= 85
        : driver.advanceBalance < 0 // Negative balance represents pending advance taken

    return matchesSearch && matchesFilter
  })

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader title="Drivers Inventory" subtitle="Manage driver assignments, advances, and compliance profiles" />
        <Link
          to="/drivers/leaderboard"
          className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-zinc-200 text-black text-xs font-semibold rounded-sm transition-colors"
        >
          <Trophy className="w-4 h-4" />
          Safety Leaderboard
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 bg-bg-surface border-b border-border flex flex-col md:flex-row gap-3 items-center justify-between flex-shrink-0">
        {/* Tabs */}
        <div className="flex items-center border border-border rounded-sm p-0.5 w-full md:w-auto bg-black">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors ${
              activeFilter === 'all'
                ? 'bg-white/10 text-white'
                : 'text-text-muted hover:text-white'
            }`}
          >
            All Drivers
          </button>
          <button
            onClick={() => setActiveFilter('high_safety')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors ${
              activeFilter === 'high_safety'
                ? 'bg-white/10 text-white'
                : 'text-text-muted hover:text-white'
            }`}
          >
            High Safety (85+)
          </button>
          <button
            onClick={() => setActiveFilter('pending_advance')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors ${
              activeFilter === 'pending_advance'
                ? 'bg-white/10 text-white'
                : 'text-text-muted hover:text-white'
            }`}
          >
            Outstanding Advances
          </button>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search driver name or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-bg-surface3 border border-border rounded-sm text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-accent transition-colors"
          />
        </div>
      </div>

      {/* Driver Grid (Scrollable) */}
      <div className="flex-1 overflow-y-auto p-4">
        {filteredDrivers.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm text-text-muted">No drivers match your query.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredDrivers.map((driver) => {
              const outstandingAdvance = driver.advanceBalance < 0 ? Math.abs(driver.advanceBalance) : 0
              const deposit = driver.advanceBalance > 0 ? driver.advanceBalance : 0

              return (
                <div
                  key={driver.id}
                  className="bg-bg-surface border border-border rounded-md p-4 shadow-card flex flex-col justify-between hover:shadow-glow hover:-translate-y-0.5 transition-all duration-200"
                >
                  {/* Top Header Card */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                        {getInitials(driver.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-white truncate text-sm">{driver.name}</p>
                        <span className="inline-block font-mono text-[9px] text-text-muted mt-0.5">
                          ID: {driver.id}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 bg-white/5 border border-border px-1.5 py-0.5 rounded-sm">
                      <Star className="w-3 h-3 text-warning fill-warning" />
                      <span className="text-[10px] text-white font-semibold">{driver.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  {/* Operational Metrics */}
                  <div className="space-y-2 mb-4 border-b border-border/50 pb-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-text-muted flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5" />
                        Phone
                      </span>
                      <span className="text-text-primary font-medium">{driver.phone}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-text-muted flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5" />
                        Safety Score
                      </span>
                      <span
                        className={`font-semibold ${
                          driver.safetyScore >= 85
                            ? 'text-success'
                            : driver.safetyScore >= 75
                            ? 'text-warning'
                            : 'text-danger'
                        }`}
                      >
                        {driver.safetyScore}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-text-muted">Total Trips</span>
                      <span className="text-white font-medium">{driver.trips} trips</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-text-muted">Efficiency</span>
                      <span className="text-white font-medium">{driver.efficiencyKmpl.toFixed(1)} km/l</span>
                    </div>
                  </div>

                  {/* Financials / Advance balance */}
                  <div className="space-y-1.5 mb-4">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-text-muted">Advance Ledger</span>
                      {outstandingAdvance > 0 ? (
                        <span className="text-danger font-mono font-medium">-{formatINR(outstandingAdvance)}</span>
                      ) : deposit > 0 ? (
                        <span className="text-success font-mono font-medium">+{formatINR(deposit)}</span>
                      ) : (
                        <span className="text-text-muted font-mono font-medium">₹0</span>
                      )}
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-text-muted">
                      <span>DL Expiry</span>
                      <span className="flex items-center gap-1 font-mono">
                        <Calendar className="w-3 h-3" />
                        {driver.dlExpiry}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-border flex gap-2">
                    <Link
                      to={`/drivers/${driver.id}/ledger`}
                      className="flex-1 py-1.5 bg-white/5 hover:bg-white/10 text-center rounded-sm text-xs text-white font-medium border border-border transition-colors flex items-center justify-center gap-1"
                    >
                      <IndianRupee className="w-3.5 h-3.5" />
                      View Ledger
                    </Link>
                    <Link
                      to={`/drivers/${driver.id}`}
                      className="flex-1 py-1.5 bg-white hover:bg-zinc-200 text-center rounded-sm text-xs text-black font-semibold transition-colors"
                    >
                      View Profile
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
