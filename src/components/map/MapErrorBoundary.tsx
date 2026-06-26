import React from 'react'
import { MapPin } from 'lucide-react'

interface ErrorBoundaryState {
  hasError: boolean
}

export class MapErrorBoundary extends React.Component<
  React.PropsWithChildren<Record<never, never>>,
  ErrorBoundaryState
> {
  constructor(props: React.PropsWithChildren<Record<never, never>>) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full min-h-[200px] bg-bg-surface2 rounded-md border border-border gap-3">
          <MapPin className="w-8 h-8 text-text-muted" />
          <p className="text-sm font-medium text-text-muted">Map unavailable — refresh to retry</p>
        </div>
      )
    }
    return this.props.children
  }
}
