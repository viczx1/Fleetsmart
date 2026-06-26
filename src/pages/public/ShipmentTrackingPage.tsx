import { useParams } from 'react-router-dom'
import { MapPin, Clock, CheckCircle, Package } from 'lucide-react'

export default function ShipmentTrackingPage() {
  const { token } = useParams()

  return (
    <div className="min-h-screen bg-bg-base p-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-7 h-7 bg-white rounded flex items-center justify-center">
            <Package className="w-4 h-4 text-black" />
          </div>
          <span className="font-heading font-bold text-lg text-text-heading">FleetSmart Tracking</span>
        </div>

        <div className="bg-bg-surface border border-border rounded-lg p-6 shadow-card mb-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-text-muted text-xs">Tracking ID</p>
              <p className="font-mono text-sm text-zinc-200 font-semibold">{token ?? 'DEMO-TOKEN'}</p>
            </div>
            <span className="px-2.5 py-1 bg-info/10 text-info text-xs font-medium rounded-full">In Transit</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-center">
              <p className="font-semibold text-text-heading text-sm">Mumbai, MH</p>
              <p className="text-text-muted text-xs">Origin</p>
            </div>
            <div className="flex-1 border-t border-dashed border-border relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-text-heading text-sm">Delhi, DL</p>
              <p className="text-text-muted text-xs">Destination</p>
            </div>
          </div>
        </div>

        <div className="bg-bg-surface border border-border rounded-lg p-6 shadow-card">
          <h2 className="font-semibold text-text-heading mb-4">Delivery Timeline</h2>
          <div className="space-y-4">
            {[
              { icon: CheckCircle, label: 'Shipment Picked Up', time: '21 May, 09:30 AM', done: true },
              { icon: MapPin, label: 'In Transit — NH48', time: '21 May, 02:15 PM', done: true },
              { icon: Clock, label: 'Estimated Delivery', time: '23 May, 08:30 AM', done: false },
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${step.done ? 'bg-success/10 text-success' : 'bg-bg-surface3 text-text-muted'}`}>
                  <step.icon className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className={`text-sm font-medium ${step.done ? 'text-text-heading' : 'text-text-muted'}`}>{step.label}</p>
                  <p className="text-xs text-text-muted">{step.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
