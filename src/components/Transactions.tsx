import { useState } from 'react'
import { useStore } from '../store/useStore'
import { catColor, catIcon, fmt } from '../lib/constants'

export default function Transactions({ onAdd }: { onAdd: () => void }) {
  const { transactions, filter, setFilter, role, removeTransaction } = useStore()
  const [sortKey, setSortKey] = useState<'date' | 'amount'>('date')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const filtered = transactions
    .filter(t =>
      t.category.toLowerCase().includes(filter.toLowerCase()) ||
      t.desc.toLowerCase().includes(filter.toLowerCase()) ||
      t.type.includes(filter.toLowerCase()) ||
      String(t.amount).includes(filter)
    )
    .sort((a, b) => {
      const va = sortKey === 'date' ? a.date : a.amount
      const vb = sortKey === 'date' ? b.date : b.amount
      return sortDir === 'asc' ? (va < vb ? -1 : 1) : (va > vb ? -1 : 1)
    })

  function toggleSort(k: 'date' | 'amount') {
    if (sortKey === k) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(k); setSortDir('desc') }
  }

  const thStyle: React.CSSProperties = {
    textAlign: 'left',
    padding: '0 14px 14px 0',
    fontSize: 10,
    color: 'var(--t3)',
    textTransform: 'uppercase',
    letterSpacing: '0.7px',
    fontWeight: 700,
    borderBottom: '1px solid var(--line)',
    whiteSpace: 'nowrap',
  }

  const tdStyle: React.CSSProperties = {
    padding: '13px 14px 13px 0',
    borderBottom: '1px solid var(--line)',
    fontSize: 13,
    color: 'var(--t2)',
    verticalAlign: 'middle',
  }

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--line)',
      borderRadius: 20,
      padding: '26px 28px',
    }}>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--t1)' }}>Recent Transactions</span>
          <span style={{
            fontSize: 11, padding: '3px 10px', borderRadius: 20,
            border: '1px solid var(--line)', color: 'var(--t2)', fontWeight: 600,
          }}>
            {filtered.length} entries
          </span>
        </div>
        {role === 'admin' && (
          <button onClick={onAdd} style={{
            background: 'var(--blue)', color: '#fff',
            border: 'none', borderRadius: 10, padding: '9px 18px',
            fontSize: 12, fontWeight: 700, cursor: 'pointer',
            fontFamily: '"Plus Jakarta Sans",sans-serif',
            letterSpacing: '0.2px', transition: 'opacity .15s',
          }}
            onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.opacity = '0.85'}
            onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.opacity = '1'}
          >
            + Add Transaction
          </button>
        )}
      </div>

      {/* Search */}
      <div style={{ marginBottom: 20 }}>
        <input
          value={filter}
          onChange={e => setFilter(e.target.value)}
          placeholder="Search category, description, type, amount…"
          style={{
            width: '100%', maxWidth: 420,
            background: 'var(--surface2)', border: '1px solid var(--line)',
            borderRadius: 10, padding: '9px 16px',
            fontSize: 13, color: 'var(--t1)',
            fontFamily: '"Plus Jakarta Sans",sans-serif',
            outline: 'none', transition: 'border-color .2s',
          }}
          onFocus={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'var(--blue)'}
          onBlur={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'var(--line)'}
        />
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
          <colgroup>
            <col style={{ width: 110 }} />
            <col style={{ width: 150 }} />
            <col />
            <col style={{ width: 100 }} />
            <col style={{ width: 110 }} />
            {role === 'admin' && <col style={{ width: 36 }} />}
          </colgroup>
          <thead>
            <tr>
              {[
                { key: 'date',   label: 'Date' },
                { key: null,     label: 'Category' },
                { key: null,     label: 'Description' },
                { key: null,     label: 'Type' },
                { key: 'amount', label: 'Amount' },
              ].map(({ key, label }) => (
                <th key={label} style={{
                  ...thStyle,
                  textAlign: label === 'Amount' ? 'right' : 'left',
                  cursor: key ? 'pointer' : 'default',
                  userSelect: 'none',
                }}
                  onClick={() => key && toggleSort(key as 'date' | 'amount')}
                >
                  {label}
                  {key === sortKey && (
                    <span style={{ marginLeft: 4, color: 'var(--blue)', fontSize: 10 }}>
                      {sortDir === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </th>
              ))}
              {role === 'admin' && <th style={thStyle} />}
            </tr>
          </thead>
          <tbody>
            {filtered.map(t => (
              <tr key={t.id}
                style={{ transition: 'background .12s' }}
                onMouseEnter={e => (e.currentTarget as HTMLTableRowElement).style.background = 'rgba(255,255,255,0.02)'}
                onMouseLeave={e => (e.currentTarget as HTMLTableRowElement).style.background = 'transparent'}
              >
                <td style={{ ...tdStyle, fontFamily: '"JetBrains Mono",monospace', fontSize: 11, color: 'var(--t3)' }}>{t.date}</td>
                <td style={tdStyle}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: 5,
                    padding: '4px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                    background: catColor(t.category) + '1e', color: catColor(t.category),
                  }}>
                    {catIcon(t.category)} {t.category}
                  </span>
                </td>
                <td style={{ ...tdStyle, fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {t.desc}
                </td>
                <td style={tdStyle}>
                  <span style={{
                    display: 'inline-flex', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                    background: t.type === 'income' ? 'rgba(31,184,118,.12)' : 'rgba(238,90,69,.12)',
                    color: t.type === 'income' ? 'var(--green)' : 'var(--red)',
                  }}>
                    {t.type}
                  </span>
                </td>
                <td style={{
                  ...tdStyle, textAlign: 'right',
                  fontFamily: '"JetBrains Mono",monospace', fontSize: 13, fontWeight: 700,
                  color: t.type === 'income' ? 'var(--green)' : 'var(--red)',
                }}>
                  {t.type === 'income' ? '+' : '−'}{fmt(t.amount)}
                </td>
                {role === 'admin' && (
                  <td style={{ ...tdStyle, textAlign: 'center', padding: '13px 0' }}>
                    <button onClick={() => removeTransaction(t.id)} style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: 'var(--t3)', fontSize: 12, opacity: 0,
                      transition: 'color .15s, opacity .15s',
                    }}
                      onMouseEnter={e => {
                        const el = e.currentTarget as HTMLButtonElement
                        el.style.opacity = '1'; el.style.color = 'var(--red)'
                      }}
                      onMouseLeave={e => {
                        const el = e.currentTarget as HTMLButtonElement
                        el.style.opacity = '0'; el.style.color = 'var(--t3)'
                      }}
                    >✕</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--t3)', fontSize: 13 }}>
            No transactions found
          </div>
        )}
      </div>
    </div>
  )
}
