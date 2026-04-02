import { useState } from 'react'
import { useStore } from './store/useStore'
import TopBar from './components/Topbar'
import PeriodSelector from './components/PeriodSelector'
import SummaryCards from './components/SummaryCards'
import Charts from './components/Charts'
import Insights from './components/Insights'
import Transactions from './components/Transactions'
import AddTransactionModal from './components/AddTransactionModal'

export type Period = '1W' | '1M' | '3M' | '1Y'

function App() {
  const { role, setRole } = useStore()
  const [period, setPeriod] = useState<Period>('1M')
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-base text-primary font-sans">
      <div className="max-w-screen-xl mx-auto px-6 py-5">

        <TopBar role={role} onRoleChange={setRole} period={'1W'} onPeriodChange={function (p: Period): void {
          throw new Error('Function not implemented.')
        } } />

        <PeriodSelector period={period} onPeriodChange={setPeriod} />

        <SummaryCards />

        <Charts period={period} />

        <Insights />

        <Transactions onAdd={() => setModalOpen(true)} />

      </div>

      {modalOpen && <AddTransactionModal close={() => setModalOpen(false)} />}
    </div>
  )
}

export default App
