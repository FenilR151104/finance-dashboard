import type { Period } from '../App'

type Props = {
  period: Period
  onPeriodChange: (p: Period) => void
}

const PERIODS: Period[] = ['1W', '1M', '3M', '1Y']

export default function PeriodSelector({ period, onPeriodChange }: Props) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-[22px] font-semibold tracking-tight text-primary">Overview</h1>

      <div className="flex bg-card border border-border rounded-xl p-1 gap-0.5">
        {PERIODS.map(p => (
          <button
            key={p}
            onClick={() => onPeriodChange(p)}
            className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
              period === p
                ? 'bg-card2 text-primary border border-border-hover'
                : 'text-secondary hover:text-primary'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  )
}