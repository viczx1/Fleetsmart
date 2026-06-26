import { Link } from 'react-router-dom'
import { Truck, MoreVertical, ArrowRight } from 'lucide-react'
import { trips } from '@/data'
import StatusBadge from '@/components/shared/StatusBadge'
import { formatDateTime } from '@/lib/utils'

export default function ActiveTripsWidget() {
  const activeTrips = trips.filter((t) => t.status !== 'delivered').slice(0, 5)

  return (
    <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card h-full flex flex-col animate-card" style={{ animationDelay: '350ms' }}>
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-text-heading">Active Trips</p>
        <Link to="/trips" className="text-xs text-brand hover:text-brand-lighter transition-colors flex items-center gap-1">
          View All <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="space-y-2 flex-1">
        {activeTrips.map((trip) => (
          <div key={trip.id} className="flex items-center gap-3 p-2.5 rounded-sm hover:bg-bg-surface2 transition-colors group">
            <div className="w-8 h-8 rounded-md bg-bg-surface3 flex items-center justify-center flex-shrink-0">
              <Truck className="w-4 h-4 text-text-muted" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-text-heading">{trip.id}</span>
                <StatusBadge status={trip.status} />
              </div>
              <p className="text-[10px] text-text-muted truncate">
                {trip.origin} → {trip.destination} &nbsp;·&nbsp; ETA: {formatDateTime(trip.eta)}
              </p>
            </div>
            <button className="opacity-0 group-hover:opacity-100 transition-opacity text-text-muted hover:text-text-heading">
              <MoreVertical className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
