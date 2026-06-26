import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, Plus, MapPin, Calendar, Receipt, ClipboardList, LayoutGrid, CheckCircle, Play, AlertOctagon } from 'lucide-react'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'
import StatusBadge from '@/components/shared/StatusBadge'
import { trips } from '@/data'
import { formatINR } from '@/lib/utils'

export default function TripsListPage() {
  const location = useLocation()
  const isDispatchView = new URLSearchParams(location.search).get('view') === 'dispatch'

  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<'all' | 'in_transit' | 'delivered' | 'delayed'>('all')

  const filteredTrips = trips.filter((trip) => {
    const matchesSearch =
      trip.lrNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trip.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trip.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trip.destination.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesTab =
      activeTab === 'all' || trip.status === activeTab

    return matchesSearch && matchesTab
  })

  const handleAction = (lrNumber: string, actionType: string) => {
    toast.success(`Trip ${lrNumber}: ${actionType} successfully!`)
  }

  // Group trips by status for Kanban Board
  const boardColumns = {
    planned: {
      label: 'Planned',
      color: 'border-t-info',
      trips: filteredTrips.filter(t => t.status === 'planned'),
    },
    in_transit: {
      label: 'In Transit',
      color: 'border-t-brand',
      trips: filteredTrips.filter(t => t.status === 'in_transit'),
    },
    delayed: {
      label: 'Delayed / Exception',
      color: 'border-t-danger',
      trips: filteredTrips.filter(t => t.status === 'delayed'),
    },
    delivered: {
      label: 'Delivered / POD Pending',
      color: 'border-t-success',
      trips: filteredTrips.filter(t => t.status === 'delivered'),
    },
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Page Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader
          title={isDispatchView ? 'Dispatch Board' : 'Trips List'}
          subtitle={isDispatchView ? 'Real-time lifecycle monitoring and active dispatch lanes' : 'Track and manage vehicle deployments and Lorry Receipts (LR)'}
        />
        <div className="flex items-center gap-2">
          {isDispatchView ? (
            <Link
              to="/trips"
              className="flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold rounded-sm border border-border transition-colors"
            >
              <LayoutGrid className="w-4 h-4" />
              Table View
            </Link>
          ) : (
            <Link
              to="/trips?view=dispatch"
              className="flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold rounded-sm border border-border transition-colors"
            >
              <ClipboardList className="w-4 h-4" />
              Board View
            </Link>
          )}
          <Link
            to="/trips/new"
            className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-zinc-200 text-black text-xs font-semibold rounded-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create Trip
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 bg-bg-surface border-b border-border flex flex-col md:flex-row gap-3 items-center justify-between flex-shrink-0">
        {/* Tabs - Only show when not in Board View */}
        {!isDispatchView ? (
          <div className="flex items-center border border-border rounded-sm p-0.5 w-full md:w-auto bg-black">
            {(['all', 'in_transit', 'delivered', 'delayed'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 md:flex-none px-3 py-1.5 text-xs font-medium rounded-sm capitalize transition-colors ${
                  activeTab === tab
                    ? 'bg-white/10 text-white'
                    : 'text-text-muted hover:text-white'
                }`}
              >
                {tab.replace('_', ' ')}
              </button>
            ))}
          </div>
        ) : (
          <div className="text-xs text-text-muted">
            Kanban Board View — Grouped by Lifecycle State
          </div>
        )}

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search LR, client, route..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-bg-surface3 border border-border rounded-sm text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-accent transition-colors"
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto p-4">
        {isDispatchView ? (
          /* Kanban Board View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-full items-start">
            {(Object.keys(boardColumns) as Array<keyof typeof boardColumns>).map((key) => {
              const col = boardColumns[key]
              return (
                <div key={key} className="bg-bg-surface border border-border rounded-md flex flex-col max-h-full overflow-hidden">
                  <div className={`p-3 border-t-2 border-b border-border ${col.color} flex justify-between items-center bg-bg-surface2`}>
                    <span className="text-xs font-semibold text-white">{col.label}</span>
                    <span className="text-[10px] bg-white/10 text-white font-mono px-2 py-0.5 rounded-full">
                      {col.trips.length}
                    </span>
                  </div>

                  <div className="p-3 space-y-3 overflow-y-auto max-h-[60vh] md:max-h-[calc(100vh-280px)]">
                    {col.trips.length === 0 ? (
                      <p className="text-[10px] text-text-muted text-center py-6">No shipments</p>
                    ) : (
                      col.trips.map((trip) => (
                        <div key={trip.id} className="bg-bg-surface3 border border-border rounded-sm p-3 space-y-2 hover:border-white/25 transition-all">
                          <div className="flex justify-between items-start">
                            <Link to={`/trips/${trip.id}`} className="font-mono text-xs font-bold text-white hover:underline">
                              {trip.lrNumber}
                            </Link>
                            <span className="text-[10px] font-mono text-text-muted">{trip.id}</span>
                          </div>

                          <p className="text-[10px] text-text-muted">Client: <strong className="text-text-primary">{trip.clientName}</strong></p>

                          <div className="flex items-center gap-1 text-[10px] text-text-primary">
                            <MapPin className="w-3 h-3 text-text-muted flex-shrink-0" />
                            <span>{trip.origin} → {trip.destination}</span>
                          </div>

                          <div className="flex justify-between items-center pt-2 border-t border-border/40 text-[10px]">
                            <span className="font-mono font-medium text-white">{formatINR(trip.freightAmount)}</span>
                            {key === 'planned' && (
                              <button
                                onClick={() => handleAction(trip.lrNumber, 'Dispatched')}
                                className="px-2 py-1 bg-white text-black hover:bg-zinc-200 font-semibold rounded-sm transition-colors flex items-center gap-1"
                              >
                                <Play className="w-2.5 h-2.5" /> Dispatch
                              </button>
                            )}
                            {key === 'in_transit' && (
                              <button
                                onClick={() => handleAction(trip.lrNumber, 'Delivered')}
                                className="px-2 py-1 bg-white text-black hover:bg-zinc-200 font-semibold rounded-sm transition-colors flex items-center gap-1"
                              >
                                <CheckCircle className="w-2.5 h-2.5" /> Deliver
                              </button>
                            )}
                            {key === 'delayed' && (
                              <button
                                onClick={() => handleAction(trip.lrNumber, 'Delay Resolved')}
                                className="px-2 py-1 bg-white text-black hover:bg-zinc-200 font-semibold rounded-sm transition-colors flex items-center gap-1"
                              >
                                <AlertOctagon className="w-2.5 h-2.5" /> Resolve
                              </button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          /* Table View */
          <div className="bg-bg-surface border border-border rounded-md shadow-card overflow-hidden">
            {filteredTrips.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-sm text-text-muted">No trips match your criteria.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border bg-bg-surface2 text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                      <th className="py-3 px-4">LR Number</th>
                      <th className="py-3 px-4">Client</th>
                      <th className="py-3 px-4">Route</th>
                      <th className="py-3 px-4 text-right">Freight</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">POD Status</th>
                      <th className="py-3 px-4">ETA / Date</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-xs text-text-primary">
                    {filteredTrips.map((trip) => (
                      <tr key={trip.id} className="hover:bg-white/5 transition-colors">
                        {/* LR Number */}
                        <td className="py-3 px-4 font-mono font-medium text-white">
                          <Link to={`/trips/${trip.id}`} className="hover:underline">
                            {trip.lrNumber}
                          </Link>
                        </td>
                        {/* Client */}
                        <td className="py-3 px-4">
                          <p className="font-medium text-white">{trip.clientName}</p>
                          <p className="text-[10px] text-text-muted">ID: {trip.id}</p>
                        </td>
                        {/* Route */}
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-text-muted flex-shrink-0" />
                            <span>
                              {trip.origin} ({trip.originState}) → {trip.destination} ({trip.destinationState})
                            </span>
                          </div>
                          <p className="text-[10px] text-text-muted pl-4">
                            Distance: {trip.distanceKm} km
                          </p>
                        </td>
                        {/* Freight */}
                        <td className="py-3 px-4 text-right font-mono font-medium">
                          {formatINR(trip.freightAmount)}
                        </td>
                        {/* Status */}
                        <td className="py-3 px-4">
                          <StatusBadge status={trip.status} />
                        </td>
                        {/* POD Status */}
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                              trip.podStatus === 'uploaded'
                                ? 'bg-success/10 text-success'
                                : 'bg-warning/10 text-warning'
                            }`}
                          >
                            {trip.podStatus === 'uploaded' ? 'Uploaded' : 'Pending'}
                          </span>
                        </td>
                        {/* ETA / Date */}
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-text-muted" />
                            <span>
                              {new Date(trip.eta).toLocaleDateString('en-IN', {
                                day: '2-digit',
                                month: 'short',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                          </div>
                        </td>
                        {/* Actions */}
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              to={`/trips/${trip.id}`}
                              className="px-2.5 py-1.5 bg-bg-surface3 hover:bg-white/5 border border-border rounded-sm text-[10px] font-medium transition-colors"
                            >
                              Details
                            </Link>
                            {trip.podStatus === 'pending' && (
                              <button className="px-2.5 py-1.5 bg-white text-black hover:bg-zinc-200 rounded-sm text-[10px] font-semibold transition-colors flex items-center gap-1">
                                <Receipt className="w-3 h-3" />
                                Upload POD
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
        )}
      </div>
    </div>
  )
}

