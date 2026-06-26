import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet'
import { Search, Navigation, AlertTriangle, Play, Loader, ShieldAlert } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import StatusBadge from '@/components/shared/StatusBadge'
import { MapErrorBoundary } from '@/components/map/MapErrorBoundary'
import { trucks } from '@/data'
import { getTruckStatusLabel } from '@/lib/utils'
import type { Truck } from '@/types'

// Tool to programmatically move the Leaflet map focus
function MapFocusController({ coords }: { coords: [number, number] }) {
  const map = useMap()
  useEffect(() => {
    map.setView(coords, 10, { animate: true, duration: 0.8 })
  }, [coords, map])
  return null
}

const statusColors = {
  moving:      '#10b981',
  stopped:     '#f59e0b',
  delayed:     '#ef4444',
  idle:        '#6b7280',
  sos:         '#dc2626',
  maintenance: '#a1a1aa',
}

export default function LiveTrackingPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<'all' | 'moving' | 'stopped' | 'delayed' | 'idle'>('all')
  const [selectedTruck, setSelectedTruck] = useState<Truck | null>(null)
  const [mapCenter, setMapCenter] = useState<[number, number]>([20.5937, 78.9629])

  // Filter trucks based on search query and status filter
  const filteredTrucks = trucks.filter((t) => {
    const matchesSearch =
      t.registration.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.driverName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = activeFilter === 'all' || t.status === activeFilter
    return matchesSearch && matchesFilter
  })

  const handleSelectTruck = (truck: Truck) => {
    setSelectedTruck(truck)
    setMapCenter([truck.lat, truck.lon])
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex-shrink-0">
        <PageHeader title="Live Fleet Tracking" subtitle="Real-time telematics and active truck positions across India" />
      </div>

      {/* Main Container */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Sidebar Inventory */}
        <div className="w-full md:w-96 border-b md:border-b-0 md:border-r border-border bg-bg-surface flex flex-col overflow-hidden">
          {/* Controls */}
          <div className="p-4 border-b border-border space-y-3 flex-shrink-0">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search truck registration or driver..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-bg-surface3 border border-border rounded-sm text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-accent transition-colors"
              />
            </div>

            {/* Filter tags */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {(['all', 'moving', 'stopped', 'delayed', 'idle'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-full transition-colors ${
                    activeFilter === filter
                      ? 'bg-white text-black'
                      : 'bg-white/5 text-text-muted hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto divide-y divide-border">
            {filteredTrucks.length === 0 ? (
              <div className="p-8 text-center text-xs text-text-muted">
                No active trucks match the filters.
              </div>
            ) : (
              filteredTrucks.map((truck) => (
                <div
                  key={truck.id}
                  onClick={() => handleSelectTruck(truck)}
                  className={`p-4 cursor-pointer hover:bg-white/5 transition-colors text-left ${
                    selectedTruck?.id === truck.id ? 'bg-white/10' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-1.5">
                    <span className="font-mono text-xs font-bold text-white tracking-wide">
                      {truck.registration}
                    </span>
                    <StatusBadge status={truck.status} />
                  </div>

                  <p className="text-[11px] text-text-muted mb-2">
                    Driver: <span className="text-text-primary font-medium">{truck.driverName}</span>
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-text-muted">
                    <span className="flex items-center gap-1">
                      <Navigation className="w-3 h-3 rotate-45 text-text-muted" />
                      {truck.speed > 0 ? `${truck.speed} km/h` : 'Stationary'}
                    </span>
                    <span>Fuel: {truck.fuelLevel}%</span>
                    <span>Odo: {truck.odometer.toLocaleString('en-IN')} km</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Map Pane */}
        <div className="flex-1 min-h-[300px] md:h-full relative bg-black">
          <MapErrorBoundary>
            <MapContainer
              center={mapCenter}
              zoom={5}
              style={{ height: '100%', width: '100%' }}
              zoomControl={true}
            >
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                subdomains="abcd"
                maxZoom={19}
              />
              <MapFocusController coords={mapCenter} />

              {filteredTrucks.map((truck) => (
                <CircleMarker
                  key={truck.id}
                  center={[truck.lat, truck.lon]}
                  radius={truck.status === 'delayed' || truck.status === 'sos' ? 10 : 8}
                  pathOptions={{
                    color: statusColors[truck.status],
                    fillColor: statusColors[truck.status],
                    fillOpacity: selectedTruck?.id === truck.id ? 1.0 : 0.8,
                    weight: selectedTruck?.id === truck.id ? 3 : 1.5,
                  }}
                  eventHandlers={{
                    click: () => {
                      setSelectedTruck(truck)
                      setMapCenter([truck.lat, truck.lon])
                    },
                  }}
                >
                  <Popup>
                    <div style={{ background: '#121212', color: '#f4f4f5', minWidth: 200, padding: 6, borderRadius: 8, fontSize: 12, border: '1px solid rgba(255,255,255,0.06)' }}>
                      <p style={{ fontFamily: 'Geist Mono, monospace', fontWeight: 700, fontSize: 13, borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 4, marginBottom: 6 }}>
                        {truck.registration}
                      </p>
                      <p style={{ margin: '2px 0', fontSize: 11 }}>
                        <span style={{ color: 'rgba(255,255,255,0.5)' }}>Driver:</span> {truck.driverName}
                      </p>
                      <p style={{ margin: '2px 0', fontSize: 11 }}>
                        <span style={{ color: 'rgba(255,255,255,0.5)' }}>Odometer:</span> {truck.odometer.toLocaleString('en-IN')} km
                      </p>
                      <p style={{ margin: '2px 0', fontSize: 11 }}>
                        <span style={{ color: 'rgba(255,255,255,0.5)' }}>Fuel Level:</span> {truck.fuelLevel}%
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
                        <span style={{ color: statusColors[truck.status], fontWeight: 600, fontSize: 11 }}>
                          ● {getTruckStatusLabel(truck.status)}
                        </span>
                        {truck.speed > 0 && (
                          <span style={{ background: 'rgba(255,255,255,0.08)', padding: '2px 6px', borderRadius: 4, fontSize: 10 }}>
                            {truck.speed} km/h
                          </span>
                        )}
                      </div>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>
          </MapErrorBoundary>
        </div>
      </div>
    </div>
  )
}
