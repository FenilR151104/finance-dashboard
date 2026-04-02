export const CAT_COLORS: Record<string, string> = {
  Salary:        '#4f8ef7',
  Freelance:     '#9b7cf8',
  Investments:   '#2dd4a0',
  Bonus:         '#22c877',
  Food:          '#f0614c',
  Transport:     '#f59e2e',
  Shopping:      '#e870a8',
  Utilities:     '#8b91a8',
  Entertainment: '#facc15',
  Health:        '#2dd4a0',
  Rent:          '#60a5fa',
  Travel:        '#e870a8',
  Education:     '#9b7cf8',
  Subscriptions: '#f0614c',
  Groceries:     '#22c877',
  Dining:        '#f59e2e',
}

export const CAT_ICONS: Record<string, string> = {
  Salary:        '💼',
  Freelance:     '💻',
  Investments:   '📈',
  Bonus:         '🎁',
  Food:          '🍔',
  Transport:     '🚌',
  Shopping:      '🛍️',
  Utilities:     '⚡',
  Entertainment: '🎬',
  Health:        '❤️',
  Rent:          '🏠',
  Travel:        '✈️',
  Education:     '📚',
  Subscriptions: '🔄',
  Groceries:     '🛒',
  Dining:        '🍽️',
}

export const ALL_CATEGORIES = Object.keys(CAT_ICONS)

export function catColor(c: string): string {
  return CAT_COLORS[c] ?? '#8b91a8'
}

export function catIcon(c: string): string {
  return CAT_ICONS[c] ?? '📌'
}

export function fmt(n: number): string {
  if (n >= 100000) return '₹' + (n / 100000).toFixed(1) + 'L'
  if (n >= 1000)   return '₹' + (n / 1000).toFixed(1) + 'K'
  return '₹' + n
}

export function fmtFull(n: number): string {
  return '₹' + n.toLocaleString('en-IN')
}
