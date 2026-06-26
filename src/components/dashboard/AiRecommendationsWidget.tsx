import { Link } from 'react-router-dom'
import { Fuel, FileText, Star, ArrowRight, Zap } from 'lucide-react'
import { aiRecommendations } from '@/data'
import { cn } from '@/lib/utils'

const iconMap: Record<string, React.ElementType> = {
  fuel:    Fuel,
  finance: FileText,
  driver:  Star,
}

const severityBg: Record<string, string> = {
  warning: 'bg-warning/10',
  danger:  'bg-danger/10',
  success: 'bg-success/10',
}

const severityText: Record<string, string> = {
  warning: 'text-warning',
  danger:  'text-danger',
  success: 'text-success',
}

export default function AiRecommendationsWidget() {
  return (
    <div className="bg-bg-surface border border-border rounded-md p-4 shadow-card h-full flex flex-col animate-card" style={{ animationDelay: '300ms' }}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-brand" />
          <p className="text-sm font-semibold text-text-heading">AI Recommendations</p>
        </div>
        <Link to="/ai-insights" className="text-xs text-brand hover:text-brand-lighter transition-colors">View All</Link>
      </div>

      <div className="space-y-3 flex-1">
        {aiRecommendations.map((rec) => {
          const Icon = iconMap[rec.type] ?? Star
          return (
            <div key={rec.id} className="flex items-start gap-3 p-3 bg-bg-surface2 rounded-sm">
              <div className={cn('w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0', severityBg[rec.severity])}>
                <Icon className={cn('w-4 h-4', severityText[rec.severity])} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-text-primary leading-relaxed">{rec.text}</p>
              </div>
              <button className="text-xs text-brand hover:text-brand-lighter font-medium transition-colors flex-shrink-0">
                {rec.action}
              </button>
            </div>
          )
        })}
      </div>

      <Link
        to="/ai-insights"
        className="mt-3 w-full flex items-center justify-center gap-1.5 py-2 text-xs text-brand hover:bg-brand/5 border border-brand/20 rounded-sm transition-colors"
      >
        Go to AI Center <ArrowRight className="w-3 h-3" />
      </Link>
    </div>
  )
}
