import { useState } from 'react'
import { Sparkles, Zap, ArrowRight, TrendingUp, ShieldCheck, HelpCircle, Check } from 'lucide-react'
import { toast } from 'sonner'
import PageHeader from '@/components/shared/PageHeader'
import { aiRecommendations } from '@/data'

export default function AiInsightsPage() {
  const [appliedRecs, setAppliedRecs] = useState<number[]>([])

  const handleApply = (id: number, actionLabel: string) => {
    if (appliedRecs.includes(id)) return
    setAppliedRecs([...appliedRecs, id])
    toast.success(`AI Recommendation applied: ${actionLabel}`)
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <PageHeader title="AI Decision Support" subtitle="Algorithmic optimization recommendations for operations and profitability" />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-4xl mx-auto w-full">
        {/* Banner */}
        <div className="bg-white/5 border border-border p-4 rounded-md flex items-start gap-3 shadow-glow">
          <div className="w-8 h-8 rounded-sm bg-white/10 flex items-center justify-center text-white flex-shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white">AI Assistant Insight Summary</p>
            <p className="text-[11px] text-text-muted mt-1 leading-relaxed">
              We identified <strong className="text-white">3 optimization opportunities</strong> across fuel usage and invoice collection tracking. Applying these recommendations could save up to <strong className="text-white">₹1,45,000</strong> this week.
            </p>
          </div>
        </div>

        {/* AI KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card">
            <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Active Opportunities</p>
            <p className="font-heading text-lg font-bold text-white mt-1">3 Recommendations</p>
          </div>
          <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card">
            <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Potential Weekly Savings</p>
            <p className="font-heading text-lg font-bold text-success mt-1">₹1.45 Lakhs</p>
          </div>
          <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card">
            <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">Safety Score Target</p>
            <p className="font-heading text-lg font-bold text-white mt-1">90% Fleet Avg</p>
          </div>
        </div>

        {/* Recommendations Feed */}
        <div className="space-y-3">
          <p className="text-xs font-semibold text-text-heading">Pending Optimization Alerts</p>
          {aiRecommendations.map((rec) => {
            const isApplied = appliedRecs.includes(rec.id)
            return (
              <div
                key={rec.id}
                className="bg-bg-surface border border-border rounded-md p-4 shadow-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-sm bg-white/5 border border-border flex items-center justify-center text-text-muted flex-shrink-0 mt-0.5">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-white uppercase tracking-wider">
                        {rec.type} Optimization
                      </span>
                      <span className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded-full ${
                        rec.severity === 'danger'
                          ? 'bg-danger/10 text-danger'
                          : rec.severity === 'warning'
                          ? 'bg-warning/10 text-warning'
                          : 'bg-success/10 text-success'
                      }`}>
                        {rec.severity}
                      </span>
                    </div>
                    <p className="text-xs text-text-primary mt-1.5 leading-relaxed">{rec.text}</p>
                  </div>
                </div>

                {/* Apply Trigger */}
                <button
                  disabled={isApplied}
                  onClick={() => handleApply(rec.id, rec.action)}
                  className={`w-full sm:w-auto px-4 py-2 text-xs font-semibold rounded-sm transition-all flex items-center justify-center gap-1.5 ${
                    isApplied
                      ? 'bg-success/15 border border-success/30 text-success cursor-default'
                      : 'bg-white text-black hover:bg-zinc-200'
                  }`}
                >
                  {isApplied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Applied
                    </>
                  ) : (
                    <>
                      Apply
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            )
          })}
        </div>

        {/* Additional Lane Benchmarking Info */}
        <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card space-y-3">
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-text-muted" />
            <p className="text-xs font-semibold text-text-heading">AI Lane Benchmarking</p>
          </div>
          <p className="text-[11px] text-text-muted leading-relaxed">
            Market freight rates are fluctuating. Based on current GPS positioning, routing a backhaul from Chennai to Bangalore for <strong className="text-white">TN09AB1234</strong> matches a Balaji Traders requirement. Recommended rate: <strong className="text-white">₹38,500 (+12% benchmark)</strong>.
          </p>
          <div className="flex justify-end pt-1">
            <button
              onClick={() => toast.success('Lane Benchmark Opportunity sent to Dispatch team!')}
              className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-[10px] text-white border border-border rounded-sm transition-colors"
            >
              Dispatch Backhaul
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
