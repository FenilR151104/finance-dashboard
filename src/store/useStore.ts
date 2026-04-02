import { create } from 'zustand'

export type Transaction = {
  id: number
  date: string
  amount: number
  category: string
  type: 'income' | 'expense'
  desc: string
}

export type Role = 'viewer' | 'admin'

type State = {
  role: Role
  transactions: Transaction[]
  filter: string
  setRole: (role: Role) => void
  setFilter: (filter: string) => void
  addTransaction: (tx: Transaction) => void
  removeTransaction: (id: number) => void
}

export const useStore = create<State>((set, get) => ({
  role: 'admin',

  transactions: [
    { id: 1,  date: '2026-04-01', amount: 85000, category: 'Salary',        type: 'income',  desc: 'April salary deposit' },
    { id: 2,  date: '2026-04-01', amount: 25000, category: 'Rent',           type: 'expense', desc: 'Monthly apartment rent' },
    { id: 3,  date: '2026-04-02', amount: 1800,  category: 'Groceries',      type: 'expense', desc: 'BigBasket weekly order' },
    { id: 4,  date: '2026-04-02', amount: 12000, category: 'Freelance',      type: 'income',  desc: 'UI design project' },
    { id: 5,  date: '2026-04-03', amount: 950,   category: 'Transport',      type: 'expense', desc: 'Metro + cab rides' },
    { id: 6,  date: '2026-04-03', amount: 3200,  category: 'Dining',         type: 'expense', desc: 'Restaurant & orders' },
    { id: 7,  date: '2026-04-04', amount: 5000,  category: 'Investments',    type: 'income',  desc: 'Mutual fund dividend' },
    { id: 8,  date: '2026-04-04', amount: 4500,  category: 'Shopping',       type: 'expense', desc: 'Myntra order & Amazon' },
    { id: 9,  date: '2026-04-05', amount: 799,   category: 'Subscriptions',  type: 'expense', desc: 'Netflix + Spotify' },
    { id: 10, date: '2026-04-05', amount: 2100,  category: 'Health',         type: 'expense', desc: 'Apollo pharmacy' },
    { id: 11, date: '2026-04-06', amount: 15000, category: 'Freelance',      type: 'income',  desc: 'Website build project' },
    { id: 12, date: '2026-04-06', amount: 1400,  category: 'Food',           type: 'expense', desc: 'Swiggy + Zepto orders' },
    { id: 13, date: '2026-04-07', amount: 3500,  category: 'Entertainment',  type: 'expense', desc: 'Weekend outing + movies' },
    { id: 14, date: '2026-04-07', amount: 2000,  category: 'Utilities',      type: 'expense', desc: 'Electricity + water bill' },
    { id: 15, date: '2026-04-08', amount: 8000,  category: 'Bonus',          type: 'income',  desc: 'Performance bonus' },
    { id: 16, date: '2026-04-08', amount: 6800,  category: 'Travel',         type: 'expense', desc: 'Goa trip booking' },
    { id: 17, date: '2026-04-09', amount: 1200,  category: 'Groceries',      type: 'expense', desc: 'Local market purchase' },
    { id: 18, date: '2026-04-09', amount: 3000,  category: 'Education',      type: 'expense', desc: 'Udemy annual plan' },
    { id: 19, date: '2026-04-10', amount: 500,   category: 'Transport',      type: 'expense', desc: 'Ola daily commute' },
    { id: 20, date: '2026-04-10', amount: 900,   category: 'Dining',         type: 'expense', desc: 'Team lunch outing' },
    { id: 21, date: '2026-04-11', amount: 45000, category: 'Investments',    type: 'income',  desc: 'Stock portfolio returns' },
    { id: 22, date: '2026-04-11', amount: 2500,  category: 'Health',         type: 'expense', desc: 'Gym membership renewal' },
    { id: 23, date: '2026-04-12', amount: 3800,  category: 'Shopping',       type: 'expense', desc: 'Electronics accessories' },
    { id: 24, date: '2026-04-13', amount: 7500,  category: 'Freelance',      type: 'income',  desc: 'Logo & brand design' },
    { id: 25, date: '2026-04-14', amount: 1100,  category: 'Food',           type: 'expense', desc: 'Blinkit groceries' },
    { id: 26, date: '2026-04-15', amount: 2000,  category: 'Subscriptions',  type: 'expense', desc: 'Adobe + ChatGPT plans' },
    { id: 27, date: '2026-04-16', amount: 4000,  category: 'Dining',         type: 'expense', desc: 'Anniversary dinner' },
    { id: 28, date: '2026-04-17', amount: 950,   category: 'Transport',      type: 'expense', desc: 'Petrol + parking' },
    { id: 29, date: '2026-04-18', amount: 20000, category: 'Bonus',          type: 'income',  desc: 'Referral commission' },
    { id: 30, date: '2026-04-19', amount: 5500,  category: 'Travel',         type: 'expense', desc: 'Weekend hill station trip' },
  ],

  filter: '',

  setRole: (role) => set({ role }),
  setFilter: (filter) => set({ filter }),
  addTransaction: (tx) => set({ transactions: [...get().transactions, tx] }),
  removeTransaction: (id) => set({ transactions: get().transactions.filter(t => t.id !== id) }),
}))
