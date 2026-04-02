import { useState } from 'react'
import { useStore } from '../store/useStore'
import { ALL_CATEGORIES, catIcon } from '../lib/constants'

export default function AddTransactionModal({ close }: { close: () => void }) {
  const { addTransaction } = useStore()
  const [form, setForm] = useState({ amount: '', category: 'Food', desc: '', type: 'expense' as 'income' | 'expense' })
  const [error, setError] = useState('')

  function submit() {
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) {
      setError('Enter a valid positive amount.')
      return
    }
    addTransaction({
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      amount: Number(form.amount),
      category: form.category,
      type: form.type,
      desc: form.desc.trim() || form.category,
    })
    close()
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'var(--surfacehi)',
    border: '1px solid var(--line)',
    borderRadius: 10, padding: '10px 14px',
    fontSize: 13, color: 'var(--t1)',
    fontFamily: '"Plus Jakarta Sans",sans-serif',
    outline: 'none', transition: 'border-color .2s',
  }

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: 10, color: 'var(--t3)',
    textTransform: 'uppercase', letterSpacing: '0.7px',
    fontWeight: 700, marginBottom: 7,
  }

  return (
    <div
      onClick={close}
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        background: 'rgba(0,0,0,0.72)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        backdropFilter: 'blur(5px)',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--surface2)',
          border: '1px solid var(--linehi)',
          borderRadius: 22, padding: 30,
          width: 400, maxWidth: '95vw',
          animation: 'popIn .2s ease',
        }}
      >
        <style>{`@keyframes popIn { from { transform: scale(.92) translateY(12px); opacity:0 } to { transform: scale(1) translateY(0); opacity:1 } }`}</style>

        <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--t1)', marginBottom: 24, letterSpacing: '-0.3px' }}>
          Add Transaction
        </h2>

        {/* Type toggle */}
        <div style={{
          display: 'flex',
          background: 'var(--surfacehi)', border: '1px solid var(--line)',
          borderRadius: 12, padding: 4, gap: 4, marginBottom: 20,
        }}>
          {(['expense', 'income'] as const).map(t => (
            <button key={t} onClick={() => setForm(f => ({ ...f, type: t }))} style={{
              flex: 1, padding: '9px 0', borderRadius: 9,
              fontSize: 13, fontWeight: 700, fontFamily: '"Plus Jakarta Sans",sans-serif',
              cursor: 'pointer', border: 'none', transition: 'all .18s', textTransform: 'capitalize',
              background: form.type === t
                ? t === 'expense' ? 'rgba(238,90,69,.2)' : 'rgba(37,201,138,.2)'
                : 'transparent',
              color: form.type === t
                ? t === 'expense' ? 'var(--red)' : 'var(--teal)'
                : 'var(--t3)',
            }}>
              {t}
            </button>
          ))}
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Amount (₹)</label>
          <input type="number" placeholder="0.00" value={form.amount}
            onChange={e => { setForm(f => ({ ...f, amount: e.target.value })); setError('') }}
            style={{ ...inputStyle, fontFamily: '"JetBrains Mono",monospace', fontSize: 15 }}
            onFocus={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'var(--blue)'}
            onBlur={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'var(--line)'}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Category</label>
          <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
            style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
            onFocus={e => (e.currentTarget as HTMLSelectElement).style.borderColor = 'var(--blue)'}
            onBlur={e => (e.currentTarget as HTMLSelectElement).style.borderColor = 'var(--line)'}
          >
            {ALL_CATEGORIES.map(c => <option key={c} value={c}>{catIcon(c)} {c}</option>)}
          </select>
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={labelStyle}>Description (optional)</label>
          <input type="text" placeholder="Short note…" value={form.desc}
            onChange={e => setForm(f => ({ ...f, desc: e.target.value }))}
            style={inputStyle}
            onFocus={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'var(--blue)'}
            onBlur={e => (e.currentTarget as HTMLInputElement).style.borderColor = 'var(--line)'}
          />
        </div>

        {error && (
          <p style={{ fontSize: 12, color: 'var(--red)', marginBottom: 14, marginTop: -12 }}>{error}</p>
        )}

        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={close} style={{
            flex: 1, background: 'var(--surfacehi)', border: '1px solid var(--line)',
            borderRadius: 10, padding: '11px 0', fontSize: 13, fontWeight: 600,
            color: 'var(--t2)', cursor: 'pointer', fontFamily: '"Plus Jakarta Sans",sans-serif',
            transition: 'border-color .15s',
          }}
            onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--linehi)'}
            onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--line)'}
          >
            Cancel
          </button>
          <button onClick={submit} style={{
            flex: 2, background: 'var(--blue)', border: 'none',
            borderRadius: 10, padding: '11px 0', fontSize: 13, fontWeight: 700,
            color: '#fff', cursor: 'pointer', fontFamily: '"Plus Jakarta Sans",sans-serif',
            transition: 'opacity .15s',
          }}
            onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.opacity = '0.85'}
            onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.opacity = '1'}
          >
            Add Transaction
          </button>
        </div>
      </div>
    </div>
  )
}
