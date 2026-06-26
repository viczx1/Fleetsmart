import { useState } from 'react'
import { AlertCircle, Calendar, ShieldAlert, CheckCircle, ShieldCheck } from 'lucide-react'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'
import { complianceAlerts } from '@/data'

export default function AlertsPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'critical' | 'warning'>('all')

  const filteredAlerts = complianceAlerts.filter((alert) => {
    if (activeTab === 'all') return true
    return alert.severity === activeTab
  })

  const handleRenew = (id: string, type: string) => {
    toast.success(`Renewal workflow initiated for ${type.toUpperCase()} (${id})`)
  }

  const getDocLabel = (doc: string) => {
    if (doc === 'puc') return 'PUC Certificate'
    return doc.charAt(0).toUpperCase() + doc.slice(1)
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader title="Compliance & Alerts" subtitle="Monitor vehicle documentation, permit expiries, and driver physicals" />
      </div>

      {/* Tabs */}
      <div className="p-4 bg-bg-surface border-b border-border flex items-center gap-1.5 flex-shrink-0">
        {(['all', 'critical', 'warning'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors ${
              activeTab === tab
                ? 'bg-white/10 text-white'
                : 'text-text-muted hover:text-white'
            }`}
          >
            {tab === 'all' ? 'All Alerts' : `${tab} issues`}
          </button>
        ))}
      </div>

      {/* Scrollable Alerts List */}
      <div className="flex-1 overflow-y-auto p-4 max-w-4xl mx-auto w-full space-y-3">
        {filteredAlerts.length === 0 ? (
          <div className="bg-bg-surface border border-border rounded-md p-8 text-center flex flex-col items-center justify-center gap-2">
            <ShieldCheck className="w-8 h-8 text-success" />
            <p className="text-sm font-semibold text-white">All Clear!</p>
            <p className="text-xs text-text-muted">No active compliance alerts detected.</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`bg-bg-surface border rounded-md p-4 shadow-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all hover:translate-x-0.5 ${
                alert.severity === 'critical' ? 'border-danger/30' : 'border-warning/30'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  alert.severity === 'critical' ? 'bg-danger/10 text-danger' : 'bg-warning/10 text-warning'
                }`}>
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-white">
                      {getDocLabel(alert.docType)} Expiring
                    </p>
                    <span className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded-full ${
                      alert.severity === 'critical' ? 'bg-danger/10 text-danger' : 'bg-warning/10 text-warning'
                    }`}>
                      {alert.severity}
                    </span>
                  </div>

                  <p className="text-xs text-text-muted mt-1">
                    {alert.registration ? (
                      <span>Vehicle: <strong className="font-mono text-white">{alert.registration}</strong></span>
                    ) : (
                      <span>Driver: <strong className="text-white">{alert.driverName}</strong></span>
                    )}
                  </p>

                  <div className="flex items-center gap-4 mt-2 text-[10px] text-text-muted">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Expires: {alert.expiryDate}
                    </span>
                    <span className={`font-semibold ${alert.severity === 'critical' ? 'text-danger' : 'text-warning'}`}>
                      {alert.daysLeft === 1 ? 'Expiring tomorrow' : `Expiring in ${alert.daysLeft} days`}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <button
                onClick={() => handleRenew(alert.id, alert.docType)}
                className="w-full sm:w-auto px-3.5 py-2 bg-white text-black hover:bg-zinc-200 text-xs font-semibold rounded-sm transition-colors flex items-center justify-center gap-1.5"
              >
                <CheckCircle className="w-4 h-4" />
                Renew Document
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
