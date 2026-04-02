import { useStore } from '../store/useStore'
import { catIcon, fmt } from '../lib/constants'

export default function Insights() {
  const { transactions } = useStore()

  const expenses = transactions.filter(t => t.type === 'expense')
  const incomes  = transactions.filter(t => t.type === 'income')

  const map: Record<string, number> = {}
  expenses.forEach(t => { map[t.category] = (map[t.category] || 0) + t.amount })
  const sorted  = Object.entries(map).sort((a, b) => b[1] - a[1])
  const highest = sorted[0] ?? ['—', 0]

  const totalIncome  = incomes.reduce((s, t) => s + t.amount, 0)
  const totalExpense = expenses.reduce((s, t) => s + t.amount, 0)
  const savingsAmt   = totalIncome - totalExpense
  const avgTxn       = expenses.length ? Math.round(totalExpense / expenses.length) : 0
  const incomeSrc    = new Set(incomes.map(t => t.category)).size
  const expCats      = new Set(expenses.map(t => t.category)).size

  const items = [
    { emoji: '🔥', label: 'Top Expense',         value: `${catIcon(highest[0])} ${highest[0]}`, sub: fmt(highest[1] as number) + ' this month' },
    { emoji: '💰', label: 'Total Savings',        value: fmt(savingsAmt),                         sub: 'Net cash retained' },
    { emoji: '📊', label: 'Avg Transaction',      value: fmt(avgTxn),                             sub: expenses.length + ' expense entries' },
    { emoji: '📅', label: 'Transactions',         value: String(transactions.length),             sub: `${incomes.length} in · ${expenses.length} out` },
    { emoji: '💳', label: 'Income Sources',       value: String(incomeSrc),                       sub: 'Diversified streams' },
    { emoji: '🧾', label: 'Expense Categories',  value: String(expCats),                          sub: 'Tracked this month' },
  ]

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(6, 1fr)',
      gap: 14,
      marginBottom: 16,
    }}>
      {items.map(item => (
        <div key={item.label} style={{
          background: 'var(--surface)',
          border: '1px solid var(--line)',
          borderRadius: 18,
          padding: '18px 20px',
          transition: 'border-color .2s',
        }}
          onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--linehi)'}
          onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--line)'}
        >
          <div style={{ fontSize: 22, marginBottom: 12 }}>{item.emoji}</div>
          <div style={{ fontSize: 10, color: 'var(--t3)', textTransform: 'uppercase', letterSpacing: '0.7px', fontWeight: 600, marginBottom: 5 }}>
            {item.label}
          </div>
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--t1)', fontFamily: '"JetBrains Mono",monospace', letterSpacing: '-0.3px', marginBottom: 4 }}>
            {item.value}
          </div>
          <div style={{ fontSize: 11, color: 'var(--t3)' }}>{item.sub}</div>
        </div>
      ))}
    </div>
  )
}