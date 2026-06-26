import { formatINR, formatINRShort } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface CurrencyDisplayProps {
  amount: number
  format?: 'full' | 'short'
  className?: string
  showPositive?: boolean
}

export default function CurrencyDisplay({ amount, format = 'full', className, showPositive }: CurrencyDisplayProps) {
  const formatted = format === 'short' ? formatINRShort(amount) : formatINR(amount)
  return (
    <span className={cn('font-mono tabular-nums', className)}>
      {showPositive && amount > 0 && '+'}
      {formatted}
    </span>
  )
}
