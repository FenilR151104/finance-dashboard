import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  Tooltip, CartesianGrid, BarChart, Bar, PieChart, Pie, Cell,
} from 'recharts'
import { useStore } from '../store/useStore'
import { catColor, catIcon, fmt } from '../lib/constants'
import type { Period } from '../App'

const TT: React.CSSProperties = {
  backgroundColor: '#141927',
  border: '1px solid rgba(255,255,255,0.09)',
  borderRadius: 10,
  color: '#edf0f7',
  fontSize: 12,
  fontFamily: '"Plus Jakarta Sans", sans-serif',
}
const TL: React.CSSProperties = { color: '#7c839e', marginBottom: 4 }

const card: React.CSSProperties = {
  background: 'var(--surface)',
  border: '1px solid var(--line)',
  borderRadius: 20,
  padding: '24px 26px',
}

function CardHeader({ title, right }: { title: string; right?: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
      <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--t1)', letterSpacing: '-0.1px' }}>{title}</span>
      {right}
    </div>
  )
}

function Badge({ text }: { text: string }) {
  return (
    <span style={{
      fontSize: 11, padding: '4px 12px', borderRadius: 20,
      border: '1px solid var(--line)', color: 'var(--t2)', fontWeight: 500,
    }}>{text}</span>
  )
}

/* ── Line Chart ── */
function LineCard({ }: { period: Period }) {
  const { transactions } = useStore()

  const byDate: Record<string, number> = {}
  transactions.forEach(t => {
    byDate[t.date] = (byDate[t.date] || 0) + (t.type === 'income' ? t.amount : -t.amount)
  })
  let running = 0
  const data = Object.entries(byDate)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, v]) => { running += v; return { date: date.slice(5), balance: running } })

  return (
    <div style={{ ...card, flex: 1, minWidth: 0 }}>
      <CardHeader title="Net Balance Trend" right={<Badge text="Apr 2026" />} />
      <ResponsiveContainer width="100%" height={230}>
        <LineChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4d88f5" stopOpacity={0.22} />
              <stop offset="100%" stopColor="#4d88f5" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis dataKey="date" tick={{ fill: '#414761', fontSize: 10 }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
          <YAxis tick={{ fill: '#414761', fontSize: 10 }} tickLine={false} axisLine={false} width={54}
            tickFormatter={v => Number(v) >= 1000 ? '₹' + Math.round(Number(v) / 1000) + 'K' : '₹' + v} />
          <Tooltip contentStyle={TT} labelStyle={TL}
            formatter={(v: unknown) => ['₹' + (v as number).toLocaleString('en-IN'), 'Balance']} />
          <Line type="monotone" dataKey="balance" stroke="#4d88f5" strokeWidth={2.5}
            dot={false} activeDot={{ r: 5, fill: '#4d88f5', strokeWidth: 0 }} fill="url(#lg)" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

/* ── Donut Chart ── */
function DonutCard() {
  const { transactions } = useStore()
  const map: Record<string, number> = {}
  transactions.filter(t => t.type === 'expense').forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount
  })
  const entries = Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 6)
  const total   = entries.reduce((s, [, v]) => s + v, 0)
  const pie     = entries.map(([name, value]) => ({ name, value }))

  return (
    <div style={{ ...card, width: 340, flexShrink: 0 }}>
      <CardHeader title="Spending Breakdown" />

      {/* Donut */}
      <div style={{ position: 'relative', width: 180, height: 180, margin: '0 auto 20px' }}>
        <ResponsiveContainer width={180} height={180}>
          <PieChart>
            <Pie data={pie} dataKey="value" cx="50%" cy="50%"
              innerRadius={54} outerRadius={82} paddingAngle={2} stroke="none">
              {pie.map((e, i) => <Cell key={i} fill={catColor(e.name)} />)}
            </Pie>
            <Tooltip contentStyle={TT} labelStyle={TL}
              formatter={(v: unknown) => ['₹' + (v as number).toLocaleString('en-IN')]} />
          </PieChart>
        </ResponsiveContainer>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none',
        }}>
          <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--t1)', fontFamily: '"JetBrains Mono",monospace', letterSpacing: '-0.5px' }}>
            {fmt(total)}
          </span>
          <span style={{ fontSize: 10, color: 'var(--t3)', marginTop: 3 }}>Total Spend</span>
        </div>
      </div>

      {/* Legend */}
      <div>
        {entries.map(([cat, val]) => (
          <div key={cat} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '8px 0', borderBottom: '1px solid var(--line)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: catColor(cat), flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: 'var(--t2)' }}>{catIcon(cat)} {cat}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--t1)', fontFamily: '"JetBrains Mono",monospace' }}>{fmt(val)}</span>
              <span style={{ fontSize: 10, color: 'var(--t3)', minWidth: 28, textAlign: 'right' }}>{Math.round((val / total) * 100)}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Bar Chart ── */
function BarCard() {
  const { transactions } = useStore()
  const inc: Record<string, number> = {}, exp: Record<string, number> = {}
  transactions.forEach(t => {
    if (t.type === 'income')  inc[t.date] = (inc[t.date] || 0) + t.amount
    if (t.type === 'expense') exp[t.date] = (exp[t.date] || 0) + t.amount
  })
  const dates = [...new Set([...Object.keys(inc), ...Object.keys(exp)])].sort()
  const data  = dates.map(d => ({ date: d.slice(5), income: inc[d] || 0, expense: exp[d] || 0 }))

  const legend = [
    { label: 'Income',  color: '#25c98a' },
    { label: 'Expense', color: '#ee5a45' },
  ]

  return (
    <div style={card}>
      <CardHeader title="Income vs Expenses" right={
        <div style={{ display: 'flex', gap: 16 }}>
          {legend.map(l => (
            <span key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--t2)' }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: l.color, opacity: 0.85, display: 'inline-block' }} />
              {l.label}
            </span>
          ))}
        </div>
      } />
      <ResponsiveContainer width="100%" height={190}>
        <BarChart data={data} barCategoryGap="35%" margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis dataKey="date" tick={{ fill: '#414761', fontSize: 10 }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
          <YAxis tick={{ fill: '#414761', fontSize: 10 }} tickLine={false} axisLine={false} width={54}
            tickFormatter={v => Number(v) >= 1000 ? '₹' + Math.round(Number(v) / 1000) + 'K' : '₹' + v} />
          <Tooltip contentStyle={TT} labelStyle={TL}
            formatter={(v: unknown) => '₹' + (v as number).toLocaleString('en-IN')} />
          <Bar dataKey="income"  fill="#25c98a" opacity={0.85} radius={[4, 4, 0, 0]} />
          <Bar dataKey="expense" fill="#ee5a45" opacity={0.85} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default function Charts({ period }: { period: Period }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 16 }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'stretch' }}>
        <LineCard period={period} />
        <DonutCard />
      </div>
      <BarCard />
    </div>
  )
}
