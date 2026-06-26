import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import { Link } from 'react-router-dom'
import { trucks } from '@/data'
import { getTruckStatusLabel } from '@/lib/utils'
import StatusBadge from '@/components/shared/StatusBadge'
import { MapErrorBoundary } from '@/components/map/MapErrorBoundary'
import { ArrowRight } from 'lucide-react'
import type { TruckStatus } from '@/types'

const statusColors: Record<TruckStatus, string> = {
  moving:      '#10b981',
  stopped:     '#f59e0b',
  delayed:     '#ef4444',
  idle:        '#6b7280',
  sos:         '#dc2626',
  maintenance: '#8b5cf6',
}

const statusCounts = trucks.reduce((acc, t) => {
  acc[t.status] = (acc[t.status] ?? 0) + 1
  return acc
}, {} as Record<string, number>)

const legendItems: { status: TruckStatus; label: string }[] = [
  { status: 'moving',  label: 'Moving' },
  { status: 'stopped', label: 'Stopped' },
  { status: 'delayed', label: 'Delayed' },
  { status: 'idle',    label: 'Idle' },
]

function MapContent() {
  return (
    <MapContainer
      center={[20.5937, 78.9629]}
      zoom={5}
      style={{ height: '100%', width: '100%', borderRadius: '8px' }}
      zoomControl={true}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        subdomains="abcd"
        maxZoom={19}
      />
      {trucks.map((truck) => (
        <CircleMarker
          key={truck.id}
          center={[truck.lat, truck.lon]}
          radius={truck.status === 'delayed' || truck.status === 'sos' ? 9 : 7}
          pathOptions={{
            color: statusColors[truck.status],
            fillColor: statusColors[truck.status],
            fillOpacity: 0.85,
            weight: truck.status === 'moving' ? 2.5 : 1.5,
          }}
        >
          <Popup>
            <div style={{ background: '#111827', color: '#e2e8f0', minWidth: 180, padding: 8, borderRadius: 8, fontSize: 12 }}>
              <p style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 600, marginBottom: 4 }}>
                {truck.registration}
              </p>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 11, marginBottom: 4 }}>
                {truck.driverName}
              </p>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{ color: statusColors[truck.status], fontSize: 11, fontWeight: 600 }}>
                  ● {getTruckStatusLabel(truck.status)}
                </span>
                {truck.speed > 0 && (
                  <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: 11 }}>
                    {truck.speed} km/h
                  </span>
                )}
              </div>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  )
}

export default function LiveMapWidget() {
  return (
    <div className="bg-bg-surface border border-border rounded-md shadow-card h-full flex flex-col overflow-hidden animate-card">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 flex-shrink-0 border-b border-border">
        <p className="text-sm font-semibold text-text-heading">Live Fleet Map</p>
        <div className="flex items-center gap-4">
          {/* Legend */}
          <div className="hidden md:flex items-center gap-3">
            {legendItems.map((item) => (
              <div key={item.status} className="flex items-center gap-1.5 text-xs text-text-muted">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: statusColors[item.status] }}
                />
                <span>{item.label}</span>
                <span className="font-mono text-text-heading/70">({statusCounts[item.status] ?? 0})</span>
              </div>
            ))}
          </div>
          <Link to="/live-tracking" className="text-xs text-brand hover:text-brand-lighter transition-colors flex items-center gap-1">
            View All Trucks <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 min-h-0">
        <MapErrorBoundary>
          <MapContent />
        </MapErrorBoundary>
      </div>
    </div>
  )
}
