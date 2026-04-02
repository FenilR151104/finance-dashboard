import type { Role } from '../store/useStore'
import type { Period } from '../App'

function PillBtn({
  label, active, onClick, activeColor, activeTextColor,
}: {
  label: string
  active: boolean
  onClick: () => void
  activeColor?: string
  activeTextColor?: string
}) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '7px 18px',
        borderRadius: 9,
        fontSize: 12,
        fontWeight: 600,
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        cursor: 'pointer',
        border: 'none',
        transition: 'all .2s',
        background: active ? (activeColor ?? 'var(--blue)') : 'transparent',
        color: active ? (activeTextColor ?? '#fff') : 'var(--t3)',
        letterSpacing: '0.2px',
        boxShadow: active ? '0 2px 10px rgba(77,136,245,0.25)' : 'none',
      }}
    >
      {label}
    </button>
  )
}

type Props = {
  role: Role
  onRoleChange: (r: Role) => void
  period: Period
  onPeriodChange: (p: Period) => void
}

export default function TopBar({ role, onRoleChange, period, onPeriodChange }: Props) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 36,
      gap: 24,
    }}>

      {/* ── Left: Logo ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
        <div style={{
          width: 44, height: 44,
          borderRadius: 14,
          background: 'linear-gradient(135deg, #4d88f5 0%, #9575f0 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20,
          boxShadow: '0 4px 20px rgba(77,136,245,0.35)',
          flexShrink: 0,
        }}>💎</div>
        <div>
          <div style={{
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: '-0.5px',
            lineHeight: 1.1,
            background: 'linear-gradient(90deg, #edf0f7 60%, #9575f0)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>Vaultr</div>
          <div style={{
            fontSize: 10,
            color: 'var(--t3)',
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
            marginTop: 2,
            fontWeight: 500,
          }}>Personal Finance</div>
        </div>
      </div>

      {/* ── Center: Breadcrumb + Period ── */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            fontSize: 11,
            fontWeight: 600,
            color: 'var(--t3)',
            letterSpacing: '1px',
            textTransform: 'uppercase',
          }}>Dashboard</span>
          <span style={{ color: 'var(--t3)', fontSize: 13 }}>/</span>
          <span style={{
            fontSize: 14,
            fontWeight: 700,
            color: 'var(--t1)',
            letterSpacing: '-0.2px',
          }}>Overview</span>
        </div>

        <div style={{ width: 1, height: 20, background: 'var(--line)' }} />

        {/* Period pills */}
        <div style={{
          display: 'flex',
          background: 'var(--surface)',
          border: '1px solid var(--line)',
          borderRadius: 12,
          padding: 4,
          gap: 2,
        }}>
          {(['1W', '1M', '3M', '1Y'] as Period[]).map(p => (
            <PillBtn
              key={p}
              label={p}
              active={period === p}
              onClick={() => onPeriodChange(p)}
              activeColor="var(--surfacehi)"
              activeTextColor="var(--t1)"
            />
          ))}
        </div>
      </div>

      {/* ── Right: Actions + Role + Avatar ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>

        {/* Notification bell */}
        <button style={{
          width: 38, height: 38,
          borderRadius: 11,
          background: 'var(--surface)',
          border: '1px solid var(--line)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
          fontSize: 15,
          transition: 'border-color .2s',
          flexShrink: 0,
        }}
          onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--linehi)'}
          onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--line)'}
        >🔔</button>

        {/* Settings */}
        <button style={{
          width: 38, height: 38,
          borderRadius: 11,
          background: 'var(--surface)',
          border: '1px solid var(--line)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
          fontSize: 15,
          transition: 'border-color .2s',
          flexShrink: 0,
        }}
          onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--linehi)'}
          onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--line)'}
        >⚙️</button>

        <div style={{ width: 1, height: 24, background: 'var(--line)' }} />

        {/* Role toggle */}
        <div style={{
          display: 'flex',
          background: 'var(--surface)',
          border: '1px solid var(--line)',
          borderRadius: 12,
          padding: 4,
          gap: 2,
        }}>
          {(['admin', 'viewer'] as Role[]).map(r => (
            <PillBtn
              key={r}
              label={r.charAt(0).toUpperCase() + r.slice(1)}
              active={role === r}
              onClick={() => onRoleChange(r)}
            />
          ))}
        </div>

        <div style={{ width: 1, height: 24, background: 'var(--line)' }} />

        {/* Avatar with online dot */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <div style={{
            width: 40, height: 40,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #f0942a 0%, #e060a0 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 800, color: '#fff',
            cursor: 'pointer', userSelect: 'none',
            boxShadow: '0 2px 12px rgba(240,148,42,0.3)',
            border: '2px solid var(--surface2)',
          }}>AK</div>
          <div style={{
            position: 'absolute',
            bottom: 1, right: 1,
            width: 9, height: 9,
            borderRadius: '50%',
            background: 'var(--teal)',
            border: '2px solid var(--bg)',
          }} />
        </div>

      </div>
    </div>
  )
}