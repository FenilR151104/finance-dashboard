import { useStore } from '../store/useStore'
import { fmt } from '../lib/constants'

type CardData = {
  accent: string
  icon: string
  label: string
  value: string
  change: string
  up: boolean
}

function Card({ accent, icon, label, value, change, up }: CardData) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--line)',
      borderRadius: 20,
      padding: '22px 24px',
      position: 'relative',
      overflow: 'hidden',
      transition: 'border-color .2s, transform .15s',
      cursor: 'default',
    }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--linehi)'
        ;(e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--line)'
        ;(e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'
      }}
    >
      {/* Glow blob */}
      <div style={{
        position: 'absolute', top: -24, right: -24,
        width: 96, height: 96, borderRadius: '50%',
        background: accent, opacity: 0.1, pointerEvents: 'none',
      }} />

      {/* Icon chip */}
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background: accent + '22',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 16, marginBottom: 16, color: accent,
      }}>
        {icon}
      </div>

      <div style={{ fontSize: 11, color: 'var(--t3)', letterSpacing: '0.8px', textTransform: 'uppercase', fontWeight: 600, marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--t1)', letterSpacing: '-0.8px', fontFamily: '"JetBrains Mono", monospace', marginBottom: 10 }}>
        {value}
      </div>
      <span style={{
        display: 'inline-flex', alignItems: 'center', gap: 4,
        fontSize: 11, fontWeight: 600,
        padding: '3px 10px', borderRadius: 20,
        background: up ? 'rgba(31,184,118,.13)' : 'rgba(238,90,69,.13)',
        color: up ? 'var(--green)' : 'var(--red)',
      }}>
        {up ? '▲' : '▼'} {change}
      </span>
    </div>
  )
}

export default function SummaryCards() {
  const { transactions } = useStore()
  const income  = transactions.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0)
  const expense = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0)
  const balance = income - expense
  const savings = income > 0 ? Math.round((balance / income) * 100) : 0

  const cards: CardData[] = [
    { accent: '#4d88f5', icon: '◈', label: 'Net Balance',    value: fmt(balance), change: '+8.4%',  up: true },
    { accent: '#25c98a', icon: '↑', label: 'Total Income',   value: fmt(income),  change: '+12.1%', up: true },
    { accent: '#f0942a', icon: '↓', label: 'Total Expenses', value: fmt(expense), change: '+3.2%',  up: false },
    { accent: '#9575f0', icon: '◎', label: 'Savings Rate',   value: savings + '%', change: savings > 30 ? 'Healthy' : 'Low', up: savings > 30 },
  ]

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 16,
      marginBottom: 20,
    }}>
      {cards.map(c => <Card key={c.label} {...c} />)}
    </div>
  )
}
